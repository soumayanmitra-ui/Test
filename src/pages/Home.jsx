import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Compass,
  HeartPulse,
  Map as MapIcon,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ToastBanner from '../components/ToastBanner';
import DestinationCard from '../components/DestinationCard';
import SmartImage from '../components/SmartImage';
import { destinations } from '../data/destinations';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const featured = destinations.slice(0, 3);
  const heroMain = destinations[1]; // Darjeeling
  const heroSide = destinations[0]; // Kolkata

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-800 border border-teal-500/30 text-teal-300 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>West Bengal Focus • Smart Travel Discovery & Local Assistance</span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-5xl leading-tight tracking-tight text-white">
              Explore More. <span className="text-teal-400">Connect Locally.</span>{' '}
              <span className="text-orange-400">Travel Safely.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              TravelMate unifies destination discovery, heritage storytelling, verified-style local guide connections, community insights, and nearby healthcare & emergency contacts in one clean platform.
            </p>

            {/* Quick Search */}
            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row gap-2.5 bg-white p-2 rounded-2xl shadow-lg max-w-xl"
            >
              <div className="flex items-center gap-2.5 flex-1 px-3">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Kolkata, Darjeeling, Digha, Sundarbans, Hooghly..."
                  className="w-full py-2 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Explore Places</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-navy-900 hover:bg-slate-100 text-sm font-semibold transition-colors"
              >
                <span>Open Traveller Dashboard</span>
                <ArrowRight className="w-4 h-4 text-teal-600" />
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-800 hover:bg-navy-700 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                <MapIcon className="w-4 h-4 text-teal-400" />
                <span>Interactive Map</span>
              </Link>
              <Link
                to="/healthcare"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500/15 hover:bg-orange-500/25 border border-orange-400/30 text-orange-300 text-sm font-semibold transition-colors"
              >
                <HeartPulse className="w-4 h-4" />
                <span>Healthcare & Emergency</span>
              </Link>
            </div>
          </div>

          {/* Real Destination Cards Preview */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-navy-800 rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <div className="h-48 overflow-hidden relative">
                <SmartImage
                  src={heroMain.image}
                  alt={heroMain.name}
                  fallbackTitle={heroMain.name}
                  fallbackSubtitle={heroMain.location}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-900/85 text-white text-xs font-medium">
                  {heroMain.location} • {heroMain.category}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-heading font-semibold text-sm text-white">
                    {heroMain.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    12 West Bengal destinations & nearby safety data
                  </p>
                </div>
                <Link
                  to={`/destinations/${heroMain.id}`}
                  className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold shrink-0"
                >
                  View
                </Link>
              </div>
            </div>

            <div className="bg-navy-800 rounded-2xl border border-white/10 p-4">
              <div className="h-24 rounded-xl overflow-hidden mb-3">
                <SmartImage
                  src={heroSide.image}
                  alt={heroSide.name}
                  fallbackTitle={heroSide.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-semibold text-white truncate">{heroSide.location}</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Heritage & Culture</p>
            </div>

            <div className="bg-navy-800 rounded-2xl border border-white/10 p-4 flex flex-col justify-between">
              <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-2">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-heading font-semibold text-white">
                  Safety First
                </p>
                <p className="text-[11px] text-slate-300 mt-1">
                  Hospitals, doctors, pharmacies & emergency numbers always 1 click away.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-14 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Unified Platform Architecture
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 mt-1">
            Three Core Pillars Built for Real Travellers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Module 1 • Explore
            </span>
            <h3 className="font-heading font-semibold text-lg text-navy-900 mt-1 mb-2">
              Destination & Heritage Discovery
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
              Browse tourist attractions, hidden estuaries, cultural stories, best visiting seasons, and interactive OpenStreetMap layers across West Bengal.
            </p>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-navy-900/10 text-navy-900 flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-navy-800">
              Module 2 • Connect
            </span>
            <h3 className="font-heading font-semibold text-lg text-navy-900 mt-1 mb-2">
              Local Guides & Travel Community
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
              Filter multilingual local tour guides by speciality and location, submit booking requests, and share travel photos and reviews with fellow explorers.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-teal-600"
              >
                <span>Find Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/community"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
              >
                <span>Community</span>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-orange-200 p-6 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Module 3 • Get Assistance
            </span>
            <h3 className="font-heading font-semibold text-lg text-navy-900 mt-1 mb-2">
              Healthcare & Emergency Directory
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
              Quickly locate nearby hospitals, specialist doctors, pharmacies, and verified national emergency helplines clearly marked for demonstration clarity.
            </p>
            <Link
              to="/healthcare"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              <span>Open Assistance Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="bg-white border-t border-slate-200 py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                West Bengal Showcase
              </span>
              <h2 className="font-heading font-bold text-2xl text-navy-900 mt-1">
                Popular Destinations to Start Exploring
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
            >
              <span>View All 12 Destinations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ToastBanner />
    </div>
  );
}
