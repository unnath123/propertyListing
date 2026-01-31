'use client';

import { useEffect, useState } from 'react';
import { publicApi, Listing } from '@/lib/api';
import { ListingCard } from './ListingCard';
import Link from 'next/link';

export function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const response = await publicApi.getListings({
          featured: true,
          limit: 6,
          sortBy: 'featured',
          sortOrder: 'desc',
        });
        setListings(response.listings || []);
      } catch (error) {
        console.error('Failed to fetch featured listings:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64" />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No featured listings available at the moment.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
      <div className="text-center mt-12">
        <Link
          href="/listings"
          className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          View All Listings
        </Link>
      </div>
    </>
  );
}
