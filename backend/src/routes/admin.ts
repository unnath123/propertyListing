import { Router } from 'express';
import multer from 'multer';
import { authenticate, requireAdmin } from '../middleware/auth';
import {
  getListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  updateListingStatus,
} from '../controllers/listingController';
import {
  uploadMedia,
  deleteMedia,
  updateMediaOrder,
} from '../controllers/mediaController';
import {
  getInquiries,
  updateInquiryStatus,
  exportInquiriesCSV,
} from '../controllers/inquiryController';
import { validateBody, validateQuery } from '../utils/validators';
import {
  CreateListingSchema,
  UpdateListingSchema,
  ListingFilterSchema,
} from '../types';

const router = Router();

// All admin routes require authentication
router.use(authenticate);
router.use(requireAdmin);

// Configure multer for memory storage (for S3 upload)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp|pdf/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and PDFs are allowed.'));
    }
  },
});

// Listing routes
router.get('/listings', validateQuery(ListingFilterSchema), getListings);
router.get('/listings/:id', getListing);
router.post('/listings', validateBody(CreateListingSchema), createListing);
router.put('/listings/:id', validateBody(UpdateListingSchema), updateListing);
router.delete('/listings/:id', deleteListing);
router.patch('/listings/:id/status', updateListingStatus);

// Media routes
router.post('/media/upload', upload.single('file'), uploadMedia);
router.delete('/media/:id', deleteMedia);
router.put('/media/order', updateMediaOrder);

// Inquiry routes
router.get('/inquiries', getInquiries);
router.patch('/inquiries/:id/status', updateInquiryStatus);
router.get('/inquiries/export/csv', exportInquiriesCSV);

export default router;
