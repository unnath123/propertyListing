import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateInquiryDTO } from '../types';
import { sendInquiryNotification } from '../services/emailService';
import { createError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

/**
 * Create inquiry (public)
 */
export async function createInquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const data: CreateInquiryDTO = req.body;

    // Honeypot spam protection
    if (data.honeypot && data.honeypot !== '') {
      // Silent fail for bots
      return res.status(200).json({ message: 'Inquiry submitted successfully' });
    }

    // Verify listing exists and is published
    const listing = await prisma.listing.findUnique({
      where: { id: data.listingId },
    });

    if (!listing) {
      throw createError('Listing not found', 404);
    }

    if (listing.status !== 'published') {
      throw createError('Listing not available', 404);
    }

    // Create inquiry
    const inquiry = await prisma.inquiry.create({
      data: {
        listingId: data.listingId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        ipAddress: req.ip,
        userAgent: req.get('user-agent'),
      },
      include: {
        listing: {
          select: {
            title: true,
            slug: true,
          },
        },
      },
    });

    // Send email notification (async, don't wait)
    sendInquiryNotification({
      listingTitle: listing.title,
      listingUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/listings/${listing.slug}`,
      inquirerName: data.name,
      inquirerEmail: data.email,
      inquirerPhone: data.phone,
      message: data.message,
    }).catch(console.error);

    res.status(201).json({ message: 'Inquiry submitted successfully' });
  } catch (error) {
    next(error);
  }
}

/**
 * Get all inquiries (admin only)
 */
export async function getInquiries(req: Request, res: Response, next: NextFunction) {
  try {
    const { status, listingId, page = '1', limit = '50' } = req.query;

    const where: any = {};
    if (status) where.status = status;
    if (listingId) where.listingId = listingId;

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const [inquiries, total] = await Promise.all([
      prisma.inquiry.findMany({
        where,
        skip,
        take: parseInt(limit as string),
        orderBy: { createdAt: 'desc' },
        include: {
          listing: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },
        },
      }),
      prisma.inquiry.count({ where }),
    ]);

    res.json({
      inquiries,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        totalPages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Update inquiry status (admin only)
 */
export async function updateInquiryStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'contacted', 'archived'].includes(status)) {
      throw createError('Invalid status', 400);
    }

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status },
    });

    res.json(inquiry);
  } catch (error) {
    next(error);
  }
}

/**
 * Export inquiries as CSV (admin only)
 */
export async function exportInquiriesCSV(req: Request, res: Response, next: NextFunction) {
  try {
    const inquiries = await prisma.inquiry.findMany({
      include: {
        listing: {
          select: {
            title: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Generate CSV
    const headers = ['Date', 'Name', 'Email', 'Phone', 'Listing', 'Message', 'Status'];
    const rows = inquiries.map((inq) => [
      inq.createdAt.toISOString(),
      inq.name,
      inq.email,
      inq.phone || '',
      inq.listing.title,
      inq.message.replace(/"/g, '""'), // Escape quotes
      inq.status,
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=inquiries.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
}
