'use client';

import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold gradient-text">VEGA</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/search"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Search
            </Link>
            <Link
              href="/watchlist"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Watchlist
            </Link>
            <Link
              href="/history"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              History
            </Link>
          </nav>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies & series..."
                className="w-full pl-10 pr-4 py-2 bg-quaternary border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon (Mobile) */}
            <Link href="/search" className="lg:hidden">
              <Search className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
            </Link>

            {/* Settings */}
            <Link
              href="/settings"
              className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Settings
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black">
          <nav className="container-custom py-4 space-y-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/search"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Search
            </Link>
            <Link
              href="/watchlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Watchlist
            </Link>
            <Link
              href="/history"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              History
            </Link>
            <Link
              href="/settings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Settings
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
