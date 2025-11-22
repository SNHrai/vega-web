import { MainLayout } from '@/components/layout/MainLayout';
import { Suspense } from 'react';
import { HeroSkeleton } from '@/components/ui/Skeleton';

export default function HomePage() {
  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <Suspense fallback={<HeroSkeleton />}>
          <section className="relative h-[70vh] w-full bg-gradient-to-b from-tertiary to-background flex items-center justify-center">
            <div className="container-custom text-center space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="gradient-text">Welcome to Vega</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
                Stream and discover movies and TV series. Ad-free with multiple sources.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href="/search"
                  className="btn-primary px-8 py-3 text-lg"
                >
                  Start Exploring
                </a>
                <a
                  href="/watchlist"
                  className="btn-secondary px-8 py-3 text-lg"
                >
                  My Watchlist
                </a>
              </div>
            </div>
          </section>
        </Suspense>

        {/* Featured Content Section */}
        <section className="container-custom py-12 space-y-8">
          <h2 className="text-3xl font-bold text-white">Featured Content</h2>
          <p className="text-gray-400">
            Content loading will be implemented in Phase 2 with provider integration...
          </p>
        </section>

        {/* Categories Section */}
        <section className="container-custom py-12 space-y-8">
          <h2 className="text-3xl font-bold text-white">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Movies', 'TV Series', 'Trending', 'Popular'].map((category) => (
              <div
                key={category}
                className="card p-6 text-center hover:scale-105 transition-transform cursor-pointer"
              >
                <h3 className="text-xl font-semibold text-white">{category}</h3>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
