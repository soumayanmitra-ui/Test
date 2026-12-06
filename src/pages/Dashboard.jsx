import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Compass,
  Heart,
  HeartPulse,
  MapPin,
  MessageSquare,
  PhoneCall,
  Pill,
  Search,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import DestinationCard from '../components/DestinationCard';
import ServiceCard from '../components/ServiceCard';
import SmartImage from '../components/SmartImage';
import { destinations } from '../data/destinations';
import { hospitals } from '../data/hospitals';
import { pharmacies } from '../data/pharmacies';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { user, posts, toggleLikePost, savedDestinationIds, bookingRequests } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const popularDestinations = destinations.filter((d) => d.isPopular).slice(0, 3);
  const recommendedAttractions = destinations.filter((d) => d.isRecommended).slice(0, 4);
  const recentPosts = posts.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  const quickAccess = [
    {
      title: 'Explore Destinations',
      subtitle: `${destinations.length} places in West Bengal`,
      to: '/explore',
      icon: Compass,
      accent: 'bg-teal-50 text-teal-600',
    },
    {
      title: 'Find Local Guides',
      subtitle: 'Multilingual regional experts',
      to: '/guides',
      icon: Users,
      accent: 'bg-navy-900/10 text-navy-900',
    },
    {
      title: 'Nearby Hospitals',
      subtitle: 'Regional hospital directory',
      to: '/healthcare?tab=hospitals',
      icon: Building2,
      accent: 'bg-red-50 text-red-600',
    },
    {
      title: 'Find Pharmacies',
      subtitle: 'Medical stores & hours',
      to: '/healthcare?tab=pharmacies',
      icon: Pill,
      accent: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Travel Community',
      subtitle: `${posts.length} stories & reviews`,
      to: '/community',
      icon: MessageSquare,
      accent: 'bg-sky-50 text-sky-600',
    },
    {
      title: 'Emergency Assistance',
      subtitle: 'Helplines 112 / 108 & map',
      to: '/healthcare#emergency',
      icon: ShieldAlert,
      accent: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-navy-800">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 text-teal-300 text-xs font-semibold border border-white/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {user ? `Welcome back, ${user.name} (${user.role})` : 'Guest Demo Session'}
                </span>
              </div>
              <h1 className="font-heading font-bold text-2xl sm:text-4xl text-white">
                Discover more. Travel smarter.
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
                Search West Bengal heritage circuits, connect with vetted-style local guides, or locate nearby healthcare services anytime.
              </p>

              <form
                onSubmit={handleSearch}
                className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 rounded-2xl max-w-xl"
              >
                <div className="flex items-center gap-2.5 flex-1 px-3">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Where do you want to explore?"
                    className="w-full py-2 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shrink-0"
                >
                  Search
                </button>
              </form>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="bg-navy-800 border border-white/10 rounded-2xl p-4">
                <p className="text-xs text-slate-300">Saved Places</p>
                <p className="font-heading font-bold text-2xl text-white mt-1">
                  {savedDestinationIds.length}
                </p>
                <Link
                  to="/profile"
                  className="text-[11px] text-teal-400 hover:underline mt-2 inline-block"
                >
                  View Trip List →
                </Link>
              </div>
              <div className="bg-navy-800 border border-white/10 rounded-2xl p-4">
                <p className="text-xs text-slate-300">Guide Requests</p>
                <p className="font-heading font-bold text-2xl text-white mt-1">
                  {bookingRequests.length}
                </p>
                <Link
                  to="/guides"
                  className="text-[11px] text-orange-400 hover:underline mt-2 inline-block"
                >
                  Book a Guide →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Cards */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg text-navy-900">
              Quick Access Modules
            </h2>
            <span className="text-xs text-slate-500">All 3 TravelMate pillars</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {quickAccess.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md hover:border-teal-500/40 transition-all flex flex-col justify-between"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-navy-900 group-hover:text-teal-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Popular Destinations */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-heading font-semibold text-lg text-navy-900">
                Popular Destinations
              </h2>
              <p className="text-xs text-slate-500">
                Top-rated spots across Kolkata, Darjeeling, Sundarbans, Digha & Hooghly
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700"
            >
              <span>See all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </section>

        {/* Recommended Attractions & Nearby Services */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-lg text-navy-900">
                Recommended Attractions
              </h2>
              <Link to="/map" className="text-xs font-semibold text-teal-600 hover:underline">
                Open Map View →
              </Link>
            </div>
            <div className="space-y-3">
              {recommendedAttractions.map((item) => (
                <Link
                  key={item.id}
                  to={`/destinations/${item.id}`}
                  className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-colors"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-sm text-navy-900 truncate mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">{item.bestTimeToVisit}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-orange-800 font-heading font-semibold text-base">
                  <HeartPulse className="w-5 h-5 text-orange-600" />
                  <span>Emergency & Quick Contacts</span>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white text-orange-700 border border-orange-200">
                  Demo Info
                </span>
              </div>
              <p className="text-xs text-orange-900/80 mb-3">
                Keep national emergency numbers handy while exploring remote hills, beaches, or river deltas.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <span className="text-slate-500 block text-[11px]">National Emergency</span>
                  <span className="font-heading font-bold text-navy-900 text-sm">112</span>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <span className="text-slate-500 block text-[11px]">Ambulance Helpline</span>
                  <span className="font-heading font-bold text-navy-900 text-sm">108</span>
                </div>
              </div>
              <Link
                to="/healthcare"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:text-orange-800"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>View Full Healthcare Directory →</span>
              </Link>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading font-semibold text-sm text-navy-900">
                Nearby Services Snapshot (Demo)
              </h3>
              <ServiceCard item={hospitals[0]} type="hospital" />
              <ServiceCard item={pharmacies[0]} type="pharmacy" />
            </div>
          </div>
        </section>

        {/* Recent Community Posts */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-heading font-semibold text-lg text-navy-900">
                Recent Community Posts
              </h2>
              <p className="text-xs text-slate-500">
                Field notes from travellers exploring West Bengal
              </p>
            </div>
            <Link
              to="/community"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700"
            >
              <span>Open Community</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col"
              >
                {post.image && (
                  <div className="h-40 overflow-hidden bg-slate-100">
                    <SmartImage
                      src={post.image}
                      alt={post.title}
                      fallbackTitle={post.location}
                      variant="post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                    <span className="font-semibold text-teal-700">{post.location}</span>
                    <span>{post.createdAt}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm text-navy-900 mb-1.5 line-clamp-1">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 flex-1">
                    {post.content}
                  </p>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        post.likedByMe ? 'text-orange-600' : 'text-slate-600 hover:text-orange-600'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-orange-500' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    <Link
                      to="/community"
                      className="font-semibold text-teal-600 hover:underline"
                    >
                      Read & Comment ({post.comments.length})
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
