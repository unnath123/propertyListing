import { Router } from 'express';
import { getListings, getListing } from '../controllers/listingController';
import { createInquiry } from '../controllers/inquiryController';
import { validateQuery, validateBody } from '../utils/validators';
import { ListingFilterSchema, CreateInquirySchema } from '../types';
import rateLimit from 'express-rate-limit';

const router = Router();

// Rate limiting for inquiry submissions
const inquiryRateLimit = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '5'),
  message: 'Too many inquiry submissions, please try again later',
});

/**
 * GET /api/listings
 * Get all published listings with filters
 */
router.get('/listings', validateQuery(ListingFilterSchema), getListings);

/**
 * GET /api/listings/:id
 * Get single listing by ID or slug
 */
router.get('/listings/:id', getListing);

/**
 * POST /api/inquiries
 * Submit inquiry (rate limited)
 */
router.post('/inquiries', inquiryRateLimit, validateBody(CreateInquirySchema), createInquiry);

export default router;
