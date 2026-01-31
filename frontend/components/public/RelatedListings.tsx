'use client';

import { useEffect, useState } from 'react';
import { publicApi, Listing } from '@/lib/api';
import { ListingCard } from './ListingCard';

interface RelatedListingsProps {
  currentListingId: string;
  category: string;
}

export function RelatedListings({ currentListingId, category }: RelatedListingsProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const response = await publicApi.getListings({
          category,
          limit: 4,
          sortBy: 'createdAt',
          sortOrder: 'desc',
        });
        // Filter out current listing
        const related = (response.listings || []).filter(
          (l) => l.id !== currentListingId
        ).slice(0, 3);
        setListings(related);
      } catch (error) {
        console.error('Failed to fetch related listings:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchRelated();
  }, [currentListingId, category]);

  if (loading || listings.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Similar Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
