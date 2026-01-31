import { z } from 'zod';

// Listing Types
export const CreateListingSchema = z.object({
  title: z.string().min(1).max(255),
  price: z.number().positive(),
  description: z.string().min(1),
  category: z.string().min(1),
  location: z.string().min(1),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  status: z.enum(['draft', 'published', 'sold', 'archived']).default('draft'),
  featured: z.boolean().default(false),
  isNew: z.boolean().default(true),
  attributes: z.record(z.any()).default({}),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  metaKeywords: z.string().optional(),
});

export const UpdateListingSchema = CreateListingSchema.partial();

export const ListingFilterSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  status: z.enum(['draft', 'published', 'sold', 'archived']).optional(),
  featured: z.boolean().optional(),
  priceMin: z.number().positive().optional(),
  priceMax: z.number().positive().optional(),
  location: z.string().optional(),
  attributes: z.record(z.any()).optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
  sortBy: z.enum(['price', 'createdAt', 'title', 'featured']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type CreateListingDTO = z.infer<typeof CreateListingSchema>;
export type UpdateListingDTO = z.infer<typeof UpdateListingSchema>;
export type ListingFilterDTO = z.infer<typeof ListingFilterSchema>;

// Inquiry Types
export const CreateInquirySchema = z.object({
  listingId: z.string().min(1),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(1).max(2000),
  honeypot: z.string().optional(), // Spam protection
});

export type CreateInquiryDTO = z.infer<typeof CreateInquirySchema>;

// Auth Types
export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type LoginDTO = z.infer<typeof LoginSchema>;

// Media Types
export interface MediaUploadResult {
  url: string;
  thumbnailUrl?: string;
  type: string;
  fileSize: number;
}
