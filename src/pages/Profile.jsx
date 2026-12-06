import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CalendarCheck,
  Edit3,
  LogIn,
  MapPin,
  Phone,
  Save,
  ShieldAlert,
  User,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';
import { useApp } from '../context/AppContext';
import { getAuthModeLabel } from '../services/supabaseClient';

export default function Profile() {
  const { user, updateProfile, savedDestinationIds, bookingRequests } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(() => ({
    name: user?.name || '',
    location: user?.location || '',
    phone: user?.phone || '',
    emergencyContact: user?.emergencyContact || '',
    bio: user?.bio || '',
  }));

  if (!user) {
    return (
      <AppLayout>
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center max-w-lg mx-auto my-8">
          <User className="w-12 h-12 text-teal-600 mx-auto mb-3" />
          <h1 className="font-heading font-bold text-xl text-navy-900">
            Sign in to view your TravelMate Profile
          </h1>
          <p className="text-sm text-slate-600 mt-1 mb-5">
            Access saved West Bengal places, emergency contacts, and guide booking requests.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-navy-900 text-sm font-semibold"
            >
              Register
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  const savedDestinations = destinations.filter((d) =>
    savedDestinationIds.includes(d.id)
  );

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Profile Header Card */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-navy-900 text-white font-heading font-bold text-xl flex items-center justify-center">
                {user.name
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading font-bold text-2xl text-navy-900">
                    {user.name}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
                    {user.role}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{user.email}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{getAuthModeLabel()}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setForm({
                  name: user.name,
                  location: user.location,
                  phone: user.phone,
                  emergencyContact: user.emergencyContact,
                  bio: user.bio,
                });
                setEditing((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-navy-900"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{editing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="mt-6 grid sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">Base Location</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">Phone</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1">Emergency Contact</label>
                <input
                  type="text"
                  value={form.emergencyContact}
                  onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-navy-900 mb-1">Bio</label>
                <textarea
                  rows={2}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6 pt-6 border-t border-slate-100 grid sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50">
                <span className="text-slate-500 flex items-center gap-1 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  Location
                </span>
                <p className="font-semibold text-navy-900">{user.location}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <span className="text-slate-500 flex items-center gap-1 mb-1">
                  <Phone className="w-3.5 h-3.5 text-teal-600" />
                  Phone
                </span>
                <p className="font-semibold text-navy-900">{user.phone}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-100">
                <span className="text-orange-700 flex items-center gap-1 mb-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-orange-600" />
                  ICE / Emergency Contact
                </span>
                <p className="font-semibold text-navy-900">{user.emergencyContact}</p>
              </div>
              <p className="sm:col-span-3 text-sm text-slate-600 mt-1">{user.bio}</p>
            </div>
          )}
        </section>

        {/* Guide Booking Requests */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg text-navy-900 flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-teal-600" />
              <span>Submitted Guide Booking Requests ({bookingRequests.length})</span>
            </h2>
            <Link to="/guides" className="text-xs font-semibold text-teal-600 hover:underline">
              Find More Guides →
            </Link>
          </div>

          {bookingRequests.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No guide requests submitted yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {bookingRequests.map((bk) => (
                <div
                  key={bk.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-semibold text-sm text-navy-900">
                      {bk.guideName}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[11px] font-semibold">
                      {bk.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Route:</strong> {bk.destination}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong>Date:</strong> {bk.preferredDate} • <strong>Group:</strong>{' '}
                    {bk.peopleCount} traveller{bk.peopleCount > 1 ? 's' : ''}
                  </p>
                  {bk.message && (
                    <p className="text-xs text-slate-500 italic">“{bk.message}”</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Saved Destinations */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg text-navy-900 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-teal-600" />
              <span>Saved Destinations ({savedDestinations.length})</span>
            </h2>
            <Link to="/explore" className="text-xs font-semibold text-teal-600 hover:underline">
              Explore More →
            </Link>
          </div>
          {savedDestinations.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              You haven’t saved any destinations yet. Click the bookmark icon on any destination card!
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
