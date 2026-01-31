import { PrismaClient, Prisma } from '@prisma/client';
import { ListingFilterDTO } from '../types';

const prisma = new PrismaClient();

/**
 * Build Prisma query from filter DTO
 */
export function buildListingQuery(filters: ListingFilterDTO) {
  const where: Prisma.ListingWhereInput = {
    // Public routes should only show published listings
    ...(filters.status ? { status: filters.status } : { status: 'published' }),
  };

  // Text search
  if (filters.search) {
    where.OR = [
      { title: { contains: filters.search, mode: 'insensitive' } },
      { description: { contains: filters.search, mode: 'insensitive' } },
      { location: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  // Category filter
  if (filters.category) {
    where.category = filters.category;
  }

  // Featured filter
  if (filters.featured !== undefined) {
    where.featured = filters.featured;
  }

  // Price range
  if (filters.priceMin || filters.priceMax) {
    where.price = {};
    if (filters.priceMin) {
      where.price.gte = new Prisma.Decimal(filters.priceMin);
    }
    if (filters.priceMax) {
      where.price.lte = new Prisma.Decimal(filters.priceMax);
    }
  }

  // Location filter
  if (filters.location) {
    where.location = { contains: filters.location, mode: 'insensitive' };
  }

  // Custom attributes (JSON field queries)
  if (filters.attributes) {
    Object.entries(filters.attributes).forEach(([key, value]) => {
      where.attributes = {
        ...(where.attributes as object),
        path: [key],
        equals: value,
      };
    });
  }

  return where;
}

/**
 * Get sort order for Prisma
 */
export function getSortOrder(sortBy: string, sortOrder: 'asc' | 'desc') {
  const orderBy: Prisma.ListingOrderByWithRelationInput = {};

  switch (sortBy) {
    case 'price':
      orderBy.price = sortOrder;
      break;
    case 'createdAt':
      orderBy.createdAt = sortOrder;
      break;
    case 'title':
      orderBy.title = sortOrder;
      break;
    case 'featured':
      orderBy.featured = sortOrder;
      break;
    default:
      orderBy.createdAt = 'desc';
  }

  return orderBy;
}

/**
 * Search listings with filters and pagination
 */
export async function searchListings(filters: ListingFilterDTO) {
  const where = buildListingQuery(filters);
  const orderBy = getSortOrder(filters.sortBy, filters.sortOrder);

  const skip = (filters.page - 1) * filters.limit;

  const [listings, total] = await Promise.all([
    prisma.listing.findMany({
      where,
      orderBy,
      skip,
      take: filters.limit,
      include: {
        media: {
          where: { isCover: true },
          take: 1,
        },
      },
    }),
    prisma.listing.count({ where }),
  ]);

  return {
    listings,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  };
}
