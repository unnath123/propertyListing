'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { publicApi, Listing, ListingFilters } from '@/lib/api';
import { ListingCard } from '@/components/public/ListingCard';
import { FilterPanel } from '@/components/public/FilterPanel';
import type { Metadata } from 'next';

export default function ListingsPage() {
  const searchParams = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [filters, setFilters] = useState<ListingFilters>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  useEffect(() => {
    // Initialize filters from URL params
    const newFilters: ListingFilters = {
      page: parseInt(searchParams.get('page') || '1'),
      limit: 20,
      sortBy: (searchParams.get('sortBy') as any) || 'createdAt',
      sortOrder: (searchParams.get('sortOrder') as any) || 'desc',
    };

    if (searchParams.get('search')) newFilters.search = searchParams.get('search') || undefined;
    if (searchParams.get('category')) newFilters.category = searchParams.get('category') || undefined;
    if (searchParams.get('priceMin')) newFilters.priceMin = parseFloat(searchParams.get('priceMin') || '0');
    if (searchParams.get('priceMax')) newFilters.priceMax = parseFloat(searchParams.get('priceMax') || '0');
    if (searchParams.get('location')) newFilters.location = searchParams.get('location') || undefined;
    if (searchParams.get('featured') === 'true') newFilters.featured = true;

    setFilters(newFilters);
  }, [searchParams]);

  useEffect(() => {
    async function fetchListings() {
      setLoading(true);
      try {
        const response = await publicApi.getListings(filters);
        setListings(response.listings || []);
        setPagination(response.pagination);
      } catch (error) {
        console.error('Failed to fetch listings:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchListings();
  }, [filters]);

  const handleFilterChange = (newFilters: Partial<ListingFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Browse Properties</h1>
        <p className="text-gray-600">
          {pagination.total > 0
            ? `Found ${pagination.total} ${pagination.total === 1 ? 'property' : 'properties'}`
            : 'No properties found'}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
        </aside>

        {/* Listings Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64" />
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No listings match your criteria.</p>
              <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setFilters((prev) => ({ ...prev, page }))}
                      className={`px-4 py-2 rounded ${
                        pagination.page === page
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
