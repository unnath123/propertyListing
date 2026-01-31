import { SearchBar } from '@/components/public/SearchBar';
import { FeaturedListings } from '@/components/public/FeaturedListings';
import { Categories } from '@/components/public/Categories';
import { TrustSection } from '@/components/public/TrustSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Property Listings - Find Your Dream Property',
  description: 'Browse and search through our extensive collection of properties. Find your perfect home or investment opportunity.',
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Dream Property
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Discover thousands of properties tailored to your needs
            </p>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <Categories />
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Properties</h2>
          <FeaturedListings />
        </div>
      </section>

      {/* Trust Section */}
      <TrustSection />
    </div>
  );
}
