import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { uploadImage, uploadDocument, deleteFile } from '../services/s3Service';
import { createError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

/**
 * Upload media for a listing
 */
export async function uploadMedia(req: Request, res: Response, next: NextFunction) {
  try {
    const { listingId } = req.body;
    const file = req.file;

    if (!file) {
      throw createError('No file provided', 400);
    }

    if (!listingId) {
      throw createError('Listing ID required', 400);
    }

    // Verify listing exists
    const listing = await prisma.listing.findUnique({ where: { id: listingId } });
    if (!listing) {
      throw createError('Listing not found', 404);
    }

    // Upload based on file type
    let uploadResult;
    if (file.mimetype.startsWith('image/')) {
      uploadResult = await uploadImage(file);
    } else if (file.mimetype === 'application/pdf') {
      uploadResult = await uploadDocument(file);
    } else {
      throw createError('Unsupported file type', 400);
    }

    // Get current max order index
    const maxOrder = await prisma.media.findFirst({
      where: { listingId },
      orderBy: { orderIndex: 'desc' },
      select: { orderIndex: true },
    });

    // Create media record
    const media = await prisma.media.create({
      data: {
        listingId,
        url: uploadResult.url,
        thumbnailUrl: uploadResult.thumbnailUrl,
        type: uploadResult.type,
        orderIndex: (maxOrder?.orderIndex ?? -1) + 1,
        fileSize: uploadResult.fileSize,
      },
    });

    res.status(201).json(media);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete media
 */
export async function deleteMedia(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) {
      throw createError('Media not found', 404);
    }

    // Extract S3 key from URL
    const urlParts = media.url.split('/');
    const key = urlParts.slice(-2).join('/'); // Get last two parts (folder/filename)

    // Delete from S3
    await deleteFile(key);

    // Delete from database
    await prisma.media.delete({ where: { id } });

    res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    next(error);
  }
}

/**
 * Update media order and cover image
 */
export async function updateMediaOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const { mediaIds, coverImageId } = req.body;

    if (!Array.isArray(mediaIds)) {
      throw createError('mediaIds must be an array', 400);
    }

    // Update order indices
    await Promise.all(
      mediaIds.map((mediaId: string, index: number) =>
        prisma.media.update({
          where: { id: mediaId },
          data: {
            orderIndex: index,
            isCover: mediaId === coverImageId,
          },
        })
      )
    );

    // Unset other cover images if coverImageId is set
    if (coverImageId) {
      const listing = await prisma.media.findUnique({
        where: { id: coverImageId },
        select: { listingId: true },
      });

      if (listing) {
        await prisma.media.updateMany({
          where: {
            listingId: listing.listingId,
            id: { not: coverImageId },
          },
          data: { isCover: false },
        });
      }
    }

    res.json({ message: 'Media order updated successfully' });
  } catch (error) {
    next(error);
  }
}
