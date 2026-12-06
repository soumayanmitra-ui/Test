import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Filter, MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import DestinationCard from '../components/DestinationCard';
import { DESTINATION_CATEGORIES, destinations } from '../data/destinations';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  useEffect(() => {
    setSearch(searchParams.get('q') || '');
  }, [searchParams]);

  const locations = useMemo(() => {
    const unique = Array.from(new Set(destinations.map((d) => d.location)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations
      .filter((d) => {
        const matchesQuery =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.district.toLowerCase().includes(q) ||
          d.shortDescription.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q));
        const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
        const matchesLocation = selectedLocation === 'All' || d.location === selectedLocation;
        return matchesQuery && matchesCategory && matchesLocation;
      })
      .sort((a, b) => {
        if (sortBy === 'rating-desc') return b.rating - a.rating;
        if (sortBy === 'rating-asc') return a.rating - b.rating;
        if (sortBy === 'reviews-desc') return b.reviewCount - a.reviewCount;
        return a.name.localeCompare(b.name);
      });
  }, [search, selectedCategory, selectedLocation, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSortBy('rating-desc');
    setSearchParams({});
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Module 1 • Explore West Bengal
              </span>
              <h1 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 mt-1">
                Explore Destinations & Hidden Gems
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Discover historical precincts, Himalayan ridges, beaches, mangrove reserves, and cultural towns.
              </p>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              Showing <strong className="text-navy-900">{filtered.length}</strong> of{' '}
              {destinations.length} demo destinations
            </div>
          </div>

          {/* Search and Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-4">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by destination name, city, or keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
              />
            </div>

            <div className="md:col-span-3 relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                aria-label="Filter by location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 relative">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                aria-label="Sort destinations"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="rating-desc">Sort: Highest Rating</option>
                <option value="rating-asc">Sort: Lowest Rating</option>
                <option value="reviews-desc">Sort: Most Reviewed</option>
                <option value="name-asc">Sort: Name (A–Z)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="md:col-span-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors"
              title="Reset all filters"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="md:hidden">Reset</span>
            </button>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
            {DESTINATION_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Compass className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-lg text-navy-900">
              No matching destinations found
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Try clearing your search keyword or selecting a broader West Bengal category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
