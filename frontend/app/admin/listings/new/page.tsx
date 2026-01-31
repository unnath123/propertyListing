'use client';

import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/api';
import { ListingForm } from '@/components/admin/ListingForm';

export default function NewListingPage() {
  const router = useRouter();

  const handleSave = async (data: any) => {
    try {
      await adminApi.createListing(data);
      router.push('/admin/listings');
    } catch (error) {
      alert('Failed to create listing');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Create New Listing</h1>
      <ListingForm onSave={handleSave} />
    </div>
  );
}
