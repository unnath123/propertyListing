import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import sharp from 'sharp';
import { MediaUploadResult } from '../types';

const s3Client = new S3Client({
  region: process.env.S3_REGION || 'us-east-1',
  ...(process.env.S3_ENDPOINT && {
    endpoint: process.env.S3_ENDPOINT,
    forcePathStyle: true,
  }),
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'property-listings-media';

/**
 * Upload image to S3 with optimization and thumbnail generation
 */
export async function uploadImage(
  file: Express.Multer.File,
  folder: string = 'listings'
): Promise<MediaUploadResult> {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 15);
  const fileExtension = file.originalname.split('.').pop()?.toLowerCase() || 'jpg';
  const fileName = `${folder}/${timestamp}-${randomString}.${fileExtension}`;

  // Validate image
  if (!file.mimetype.startsWith('image/')) {
    throw new Error('File must be an image');
  }

  // Optimize main image (max width 1920px, quality 85%)
  const optimizedImage = await sharp(file.buffer)
    .resize(1920, null, { withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer();

  // Generate thumbnail (400x400px)
  const thumbnail = await sharp(file.buffer)
    .resize(400, 400, { fit: 'cover' })
    .jpeg({ quality: 80 })
    .toBuffer();

  const thumbnailFileName = `${folder}/thumbnails/${timestamp}-${randomString}.${fileExtension}`;

  // Upload main image
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileName,
      Body: optimizedImage,
      ContentType: file.mimetype,
      ACL: 'public-read',
    })
  );

  // Upload thumbnail
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: thumbnailFileName,
      Body: thumbnail,
      ContentType: file.mimetype,
      ACL: 'public-read',
    })
  );

  // Construct URLs (adjust based on your S3 setup)
  const baseUrl = process.env.S3_PUBLIC_URL || `https://${BUCKET_NAME}.s3.${process.env.S3_REGION}.amazonaws.com`;
  const url = `${baseUrl}/${fileName}`;
  const thumbnailUrl = `${baseUrl}/${thumbnailFileName}`;

  return {
    url,
    thumbnailUrl,
    type: 'image',
    fileSize: optimizedImage.length,
  };
}

/**
 * Upload PDF or other document to S3
 */
export async function uploadDocument(
  file: Express.Multer.File,
  folder: string = 'documents'
): Promise<MediaUploadResult> {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 15);
  const fileExtension = file.originalname.split('.').pop()?.toLowerCase() || 'pdf';
  const fileName = `${folder}/${timestamp}-${randomString}.${fileExtension}`;

  // Validate file size (max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('File size must be less than 10MB');
  }

  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileName,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'public-read',
    })
  );

  const baseUrl = process.env.S3_PUBLIC_URL || `https://${BUCKET_NAME}.s3.${process.env.S3_REGION}.amazonaws.com`;
  const url = `${baseUrl}/${fileName}`;

  return {
    url,
    type: file.mimetype.includes('pdf') ? 'pdf' : 'document',
    fileSize: file.size,
  };
}

/**
 * Delete file from S3
 */
export async function deleteFile(key: string): Promise<void> {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })
  );
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}
