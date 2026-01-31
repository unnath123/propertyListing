'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Listing } from '@/lib/api';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const coverImage = listing.media?.find((m) => m.isCover) || listing.media?.[0];
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(listing.price));

  return (
    <Link href={`/listings/${listing.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group">
        <div className="relative h-48 bg-gray-200">
          {coverImage ? (
            <Image
              src={coverImage.thumbnailUrl || coverImage.url}
              alt={coverImage.altText || listing.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
          {listing.featured && (
            <div className="absolute top-2 left-2 bg-primary-600 text-white px-2 py-1 rounded text-sm font-semibold">
              Featured
            </div>
          )}
          {listing.isNew && (
            <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
              New
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary-600 transition">
            {listing.title}
          </h3>
          <p className="text-2xl font-bold text-primary-600 mb-2">{price}</p>
          <p className="text-gray-600 text-sm mb-2">📍 {listing.location}</p>
          <p className="text-gray-500 text-sm line-clamp-2">{listing.description}</p>
          
          {listing.attributes && (
            <div className="mt-3 flex gap-4 text-sm text-gray-600">
              {listing.attributes.bedrooms && (
                <span>🛏️ {listing.attributes.bedrooms} beds</span>
              )}
              {listing.attributes.bathrooms && (
                <span>🚿 {listing.attributes.bathrooms} baths</span>
              )}
              {listing.attributes.area && (
                <span>📐 {listing.attributes.area} sqft</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
