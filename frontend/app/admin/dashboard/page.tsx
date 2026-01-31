'use client';

import { useEffect, useState } from 'react';
import { adminApi, publicApi } from '@/lib/api';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalListings: 0,
    publishedListings: 0,
    totalInquiries: 0,
    newInquiries: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [listingsResponse, inquiriesResponse] = await Promise.all([
          publicApi.getListings({ limit: 1 }),
          adminApi.getInquiries({ limit: 1 }),
        ]);

        // Get full counts
        const [allListings, publishedListings, allInquiries, newInquiries] = await Promise.all([
          adminApi.getListings({ limit: 1 }).then((r) => r.pagination?.total || 0),
          publicApi.getListings({ status: 'published', limit: 1 }).then((r) => r.pagination?.total || 0),
          adminApi.getInquiries({ limit: 1 }).then((r) => r.pagination?.total || 0),
          adminApi.getInquiries({ status: 'new', limit: 1 }).then((r) => r.pagination?.total || 0),
        ]);

        setStats({
          totalListings: allListings,
          publishedListings: publishedListings,
          totalInquiries: allInquiries,
          newInquiries: newInquiries,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Listings</h3>
          <p className="text-3xl font-bold text-primary-600">{stats.totalListings}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Published</h3>
          <p className="text-3xl font-bold text-green-600">{stats.publishedListings}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Inquiries</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalInquiries}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 text-sm font-medium mb-2">New Inquiries</h3>
          <p className="text-3xl font-bold text-orange-600">{stats.newInquiries}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/listings"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Listings</h2>
          <p className="text-gray-600">Create, edit, and manage property listings</p>
        </Link>

        <Link
          href="/admin/inquiries"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">View Inquiries</h2>
          <p className="text-gray-600">Manage and respond to property inquiries</p>
        </Link>
      </div>
    </div>
  );
}
