import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateListingDTO, UpdateListingDTO } from '../types';
import { generateSlug } from '../services/s3Service';
import { createError } from '../middleware/errorHandler';
import { searchListings } from '../services/searchService';

const prisma = new PrismaClient();

/**
 * Get all listings with filters (public or admin)
 */
export async function getListings(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = req.query as any;
    const result = await searchListings(filters);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

/**
 * Get single listing by slug or ID
 */
export async function getListing(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    
    const listing = await prisma.listing.findFirst({
      where: {
        OR: [
          { id },
          { slug: id },
        ],
      },
      include: {
        media: {
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!listing) {
      throw createError('Listing not found', 404);
    }

    // Only show published listings to non-admin users
    if (!req.user && listing.status !== 'published') {
      throw createError('Listing not found', 404);
    }

    res.json(listing);
  } catch (error) {
    next(error);
  }
}

/**
 * Create new listing (admin only)
 */
export async function createListing(req: Request, res: Response, next: NextFunction) {
  try {
    const data: CreateListingDTO = req.body;

    // Generate slug from title
    let slug = generateSlug(data.title);
    
    // Ensure slug is unique
    let existing = await prisma.listing.findUnique({ where: { slug } });
    let counter = 1;
    while (existing) {
      slug = `${generateSlug(data.title)}-${counter}`;
      existing = await prisma.listing.findUnique({ where: { slug } });
      counter++;
    }

    const listing = await prisma.listing.create({
      data: {
        ...data,
        slug,
        price: new PrismaClient().$queryRaw`${data.price}` as any,
      },
      include: {
        media: true,
      },
    });

    res.status(201).json(listing);
  } catch (error) {
    next(error);
  }
}

/**
 * Update listing (admin only)
 */
export async function updateListing(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data: UpdateListingDTO = req.body;

    // Check if listing exists
    const existing = await prisma.listing.findUnique({ where: { id } });
    if (!existing) {
      throw createError('Listing not found', 404);
    }

    // Update slug if title changed
    let updateData: any = { ...data };
    if (data.title && data.title !== existing.title) {
      let slug = generateSlug(data.title);
      let slugExists = await prisma.listing.findUnique({ where: { slug } });
      let counter = 1;
      while (slugExists && slugExists.id !== id) {
        slug = `${generateSlug(data.title)}-${counter}`;
        slugExists = await prisma.listing.findUnique({ where: { slug } });
        counter++;
      }
      updateData.slug = slug;
    }

    const listing = await prisma.listing.update({
      where: { id },
      data: updateData,
      include: {
        media: {
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    res.json(listing);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete listing (admin only)
 */
export async function deleteListing(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({ where: { id } });
    if (!listing) {
      throw createError('Listing not found', 404);
    }

    await prisma.listing.delete({ where: { id } });

    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    next(error);
  }
}

/**
 * Update listing status (admin only)
 */
export async function updateListingStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['draft', 'published', 'sold', 'archived'].includes(status)) {
      throw createError('Invalid status', 400);
    }

    const listing = await prisma.listing.update({
      where: { id },
      data: { status },
    });

    res.json(listing);
  } catch (error) {
    next(error);
  }
}
