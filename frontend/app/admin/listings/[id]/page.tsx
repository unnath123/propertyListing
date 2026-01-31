'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { adminApi, Listing } from '@/lib/api';
import { ListingForm } from '@/components/admin/ListingForm';

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && id !== 'new') {
      fetchListing();
    } else {
      setLoading(false);
    }
  }, [id]);

  async function fetchListing() {
    try {
      const data = await adminApi.getListing(id);
      setListing(data);
    } catch (error) {
      console.error('Failed to fetch listing:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async (data: Partial<Listing>) => {
    try {
      if (id === 'new') {
        await adminApi.createListing(data);
      } else {
        await adminApi.updateListing(id, data);
      }
      router.push('/admin/listings');
    } catch (error) {
      alert('Failed to save listing');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        {id === 'new' ? 'Create New Listing' : 'Edit Listing'}
      </h1>
      <ListingForm listing={listing} onSave={handleSave} />
    </div>
  );
}
