'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { publicApi, Listing } from '@/lib/api';
import { InquiryForm } from '@/components/public/InquiryForm';
import { RelatedListings } from '@/components/public/RelatedListings';

export default function ListingDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    async function fetchListing() {
      if (!slug) return;
      
      try {
        const data = await publicApi.getListing(slug);
        setListing(data);
      } catch (error) {
        console.error('Failed to fetch listing:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchListing();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-200 animate-pulse rounded-lg h-96 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-gray-200 animate-pulse h-8 rounded" />
            <div className="bg-gray-200 animate-pulse h-4 rounded" />
          </div>
          <div className="bg-gray-200 animate-pulse h-64 rounded" />
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Listing Not Found</h1>
        <p className="text-gray-600">The property you&apos;re looking for doesn&apos;t exist or has been removed.</p>
      </div>
    );
  }

  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(listing.price));

  const images = listing.media?.filter((m) => m.type === 'image') || [];
  const selectedImage = images[selectedImageIndex] || images[0];

  return (
    <>
      {/* SEO Metadata would be set via next/head in a real app */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        {images.length > 0 && (
          <div className="mb-8">
            <div className="relative h-96 mb-4 rounded-lg overflow-hidden bg-gray-200">
              {selectedImage && (
                <Image
                  src={selectedImage.url}
                  alt={selectedImage.altText || listing.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="100vw"
                />
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative h-20 rounded overflow-hidden border-2 ${
                      selectedImageIndex === index ? 'border-primary-600' : 'border-transparent'
                    }`}
                  >
                    <Image
                      src={image.thumbnailUrl || image.url}
                      alt={image.altText || `${listing.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 25vw, 16vw"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                {listing.featured && (
                  <span className="bg-primary-600 text-white px-2 py-1 rounded text-sm font-semibold">
                    Featured
                  </span>
                )}
                {listing.isNew && (
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                    New
                  </span>
                )}
                <span className="text-gray-500 text-sm">{listing.category}</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
              <p className="text-2xl font-bold text-primary-600 mb-4">{price}</p>
              <p className="text-gray-600">📍 {listing.location}</p>
              {listing.address && (
                <p className="text-gray-600">{listing.address}</p>
              )}
            </div>

            {/* Attributes */}
            {listing.attributes && Object.keys(listing.attributes).length > 0 && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h2 className="text-xl font-semibold mb-4">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(listing.attributes).map(([key, value]) => (
                    <div key={key}>
                      <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                      <span className="ml-2 font-semibold">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-line">{listing.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-20">
              <h2 className="text-xl font-semibold mb-4">Interested?</h2>
              <InquiryForm listingId={listing.id} listingTitle={listing.title} />
            </div>
          </div>
        </div>

        {/* Related Listings */}
        <div className="mt-12">
          <RelatedListings currentListingId={listing.id} category={listing.category} />
        </div>
      </div>
    </>
  );
}
