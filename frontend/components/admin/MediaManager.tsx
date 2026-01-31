'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { adminApi, Media } from '@/lib/api';

interface MediaManagerProps {
  listingId: string;
}

export function MediaManager({ listingId }: MediaManagerProps) {
  const [media, setMedia] = useState<Media[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchMedia();
  }, [listingId]);

  async function fetchMedia() {
    try {
      const listing = await adminApi.getListing(listingId);
      setMedia(listing.media || []);
    } catch (error) {
      console.error('Failed to fetch media:', error);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await adminApi.uploadMedia(listingId, file);
      fetchMedia();
    } catch (error) {
      alert('Failed to upload image');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this image?')) return;

    try {
      await adminApi.deleteMedia(id);
      fetchMedia();
    } catch (error) {
      alert('Failed to delete image');
    }
  }

  async function handleSetCover(id: string) {
    try {
      const mediaIds = media.map((m) => m.id);
      await adminApi.updateMediaOrder(mediaIds, id);
      fetchMedia();
    } catch (error) {
      alert('Failed to set cover image');
    }
  }

  return (
    <div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
        />
        {uploading && <p className="text-sm text-gray-600 mt-2">Uploading...</p>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {media.map((item) => (
          <div key={item.id} className="relative group">
            <div className="relative h-32 bg-gray-200 rounded overflow-hidden">
              <Image
                src={item.thumbnailUrl || item.url}
                alt={item.altText || 'Media'}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {item.isCover && (
                <div className="absolute top-2 left-2 bg-primary-600 text-white px-2 py-1 rounded text-xs">
                  Cover
                </div>
              )}
            </div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => handleSetCover(item.id)}
                className="text-xs text-primary-600 hover:text-primary-700"
              >
                Set Cover
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-xs text-red-600 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
