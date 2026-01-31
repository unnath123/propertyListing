'use client';

import Link from 'next/link';

const categories = [
  { name: 'Residential', slug: 'residential', icon: '🏠' },
  { name: 'Commercial', slug: 'commercial', icon: '🏢' },
  { name: 'Land', slug: 'land', icon: '🌳' },
  { name: 'Industrial', slug: 'industrial', icon: '🏭' },
];

export function Categories() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/listings?category=${category.slug}`}
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center group"
        >
          <div className="text-4xl mb-3">{category.icon}</div>
          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary-600 transition">
            {category.name}
          </h3>
        </Link>
      ))}
    </div>
  );
}
