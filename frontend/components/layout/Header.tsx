'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';

export function Header() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const authenticated = isAuthenticated();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            PropertyListings
          </Link>
          
          <nav className="flex gap-6">
            {!isAdmin && (
              <>
                <Link
                  href="/"
                  className={`hover:text-primary-600 transition ${
                    pathname === '/' ? 'text-primary-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/listings"
                  className={`hover:text-primary-600 transition ${
                    pathname === '/listings' ? 'text-primary-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  Browse
                </Link>
              </>
            )}
            
            {authenticated && (
              <Link
                href="/admin/dashboard"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Admin
              </Link>
            )}
            
            {!authenticated && !isAdmin && (
              <Link
                href="/admin/login"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Admin Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
