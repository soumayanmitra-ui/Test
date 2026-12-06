import React, { useMemo, useState } from 'react';
import { Award, Languages, MapPin, RotateCcw, Search, Star, Users } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import GuideCard from '../components/GuideCard';
import { guides } from '../data/guides';
import { useApp } from '../context/AppContext';

export default function Guides() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [minRating, setMinRating] = useState('0');
  const [contactGuide, setContactGuide] = useState(null);
  const [contactMsg, setContactMsg] = useState('');

  const locations = useMemo(
    () => ['All', ...Array.from(new Set(guides.map((g) => g.location)))],
    []
  );
  const languages = useMemo(
    () => ['All', ...Array.from(new Set(guides.flatMap((g) => g.languages)))],
    []
  );
  const specialties = useMemo(
    () => ['All', ...Array.from(new Set(guides.flatMap((g) => g.specialties)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.location.toLowerCase().includes(q) ||
        g.shortIntro.toLowerCase().includes(q) ||
        g.specialties.some((s) => s.toLowerCase().includes(q));
      const matchesLoc = locationFilter === 'All' || g.location === locationFilter;
      const matchesLang =
        languageFilter === 'All' || g.languages.includes(languageFilter);
      const matchesSpec =
        specialtyFilter === 'All' || g.specialties.includes(specialtyFilter);
      const matchesRating = g.rating >= parseFloat(minRating || '0');
      return matchesSearch && matchesLoc && matchesLang && matchesSpec && matchesRating;
    });
  }, [search, locationFilter, languageFilter, specialtyFilter, minRating]);

  const resetFilters = () => {
    setSearch('');
    setLocationFilter('All');
    setLanguageFilter('All');
    setSpecialtyFilter('All');
    setMinRating('0');
  };

  const handleSendContact = (e) => {
    e.preventDefault();
    if (!contactMsg.trim()) return;
    showToast(`Direct inquiry sent to ${contactGuide.name} (Demo Simulation)`);
    setContactMsg('');
    setContactGuide(null);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header + Filters */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Module 2 • Connect Locally
              </span>
              <h1 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 mt-1">
                Local Tour Guide Finder
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Connect with multilingual West Bengal guides for heritage walks, treks, and safe river excursions.
              </p>
            </div>
            <span className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              Showing <strong className="text-navy-900">{filtered.length}</strong> of{' '}
              {guides.length} demo guides
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guide name or expertise..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
              />
            </div>

            <div className="lg:col-span-2 relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                aria-label="Filter guide by location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 relative">
              <Languages className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                aria-label="Filter guide by language"
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === 'All' ? 'All Languages' : lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 relative">
              <Award className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                aria-label="Filter guide by speciality"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec === 'All' ? 'All Specialities' : spec}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 flex gap-2">
              <div className="relative flex-1">
                <Star className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  aria-label="Minimum rating"
                  value={minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                  className="w-full pl-9 pr-2 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="0">Any Rating</option>
                  <option value="4.7">4.7+ Stars</option>
                  <option value="4.8">4.8+ Stars</option>
                  <option value="4.9">4.9+ Stars</option>
                </select>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filters"
                className="px-3 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Guide Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-lg text-navy-900">
              No local guides match those filters
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Try broadening your language or speciality selection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((guide) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                onContact={(g) => setContactGuide(g)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Contact Guide Modal */}
      {contactGuide && (
        <div className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-heading font-semibold text-lg text-navy-900">
              Contact {contactGuide.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-4">
              {contactGuide.location} • {contactGuide.languages.join(', ')}
            </p>
            <form onSubmit={handleSendContact} className="space-y-3">
              <textarea
                rows={4}
                required
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Write your question about dates, routes, or group size..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setContactGuide(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
                >
                  Send Inquiry (Demo)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
