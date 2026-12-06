import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Compass,
  Languages,
  MapPin,
  Star,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import SmartImage from '../components/SmartImage';
import ReviewSection from '../components/ReviewSection';
import { guides } from '../data/guides';
import { destinations } from '../data/destinations';
import { useApp } from '../context/AppContext';

export default function GuideDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, createBookingRequest } = useApp();

  const guide = guides.find((g) => g.id === id);

  const [travellerName, setTravellerName] = useState(user?.name || '');
  const [destination, setDestination] = useState(
    guide ? `${guide.location} Tour` : 'West Bengal'
  );
  const [preferredDate, setPreferredDate] = useState('2026-12-20');
  const [peopleCount, setPeopleCount] = useState(2);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState(null);

  if (!guide) {
    return (
      <AppLayout>
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <h1 className="font-heading font-bold text-xl text-navy-900">Guide not found</h1>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Guides</span>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const coveredDestinations = destinations.filter((d) =>
    guide.destinationIds.includes(d.id)
  );

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!travellerName.trim() || !destination.trim() || !preferredDate) {
      setFormError('Please fill in your name, destination, and preferred date.');
      return;
    }
    setFormError('');
    const created = createBookingRequest({
      guideId: guide.id,
      guideName: guide.name,
      travellerName: travellerName.trim(),
      destination: destination.trim(),
      preferredDate,
      peopleCount: Number(peopleCount) || 1,
      message: message.trim() || 'Looking forward to exploring with you!',
    });
    setSubmittedBooking(created);
    setMessage('');
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-teal-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Local Guides</span>
        </button>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Guide Profile */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                <SmartImage
                  src={guide.avatar}
                  alt={guide.name}
                  fallbackTitle={guide.name}
                  variant="avatar"
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
                      Demo Local Guide
                    </span>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-orange-50 text-orange-700 text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                      <span>
                        {guide.rating.toFixed(1)} ({guide.reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                  <h1 className="font-heading font-bold text-2xl text-navy-900">
                    {guide.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-2">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-teal-600" />
                      {guide.location}, {guide.district}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Award className="w-4 h-4 text-orange-500" />
                      {guide.experienceYears} years experience
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-4 h-4 text-navy-900" />
                      {guide.availabilityNote}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="font-heading font-semibold text-base text-navy-900 mb-1.5">
                    About {guide.name}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{guide.fullBio}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 mb-1.5">
                      <Languages className="w-4 h-4 text-teal-600" />
                      <span>Languages Spoken</span>
                    </div>
                    <p className="text-sm text-slate-700">{guide.languages.join(', ')}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 mb-1.5">
                      <Compass className="w-4 h-4 text-orange-500" />
                      <span>Reference Fee</span>
                    </div>
                    <p className="text-sm text-slate-700">{guide.hourlyRateNote}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Areas of Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {guide.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 rounded-xl bg-navy-900/5 text-navy-900 text-xs font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {coveredDestinations.length > 0 && (
                  <div className="pt-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Destinations Covered
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {coveredDestinations.map((dest) => (
                        <Link
                          key={dest.id}
                          to={`/destinations/${dest.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{dest.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Reviews */}
            <ReviewSection
              targetType="guide"
              targetId={guide.id}
              targetName={guide.name}
            />
          </div>

          {/* Booking Request Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm sticky top-24">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg text-navy-900">
                    Request a Guided Tour
                  </h2>
                  <p className="text-xs text-slate-500">
                    Simulated booking inquiry • No real payments required
                  </p>
                </div>
              </div>

              {submittedBooking && (
                <div className="my-4 p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900">
                  <div className="flex items-center gap-2 font-semibold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                    <span>Booking Request Submitted (Demo)</span>
                  </div>
                  <p className="text-xs text-teal-800 leading-relaxed">
                    Request for <strong>{submittedBooking.destination}</strong> on{' '}
                    <strong>{submittedBooking.preferredDate}</strong> ({submittedBooking.peopleCount}{' '}
                    traveller{submittedBooking.peopleCount > 1 ? 's' : ''}) is saved to your{' '}
                    <Link to="/profile" className="underline font-semibold">
                      Profile
                    </Link>
                    .
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmitBooking} className="space-y-4 mt-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Traveller Name
                  </label>
                  <input
                    type="text"
                    required
                    value={travellerName}
                    onChange={(e) => setTravellerName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Destination / Route
                  </label>
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Victoria Memorial & North Kolkata Walk"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1">
                      Number of People
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      required
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1">
                    Message & Preferences
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred start time, accessibility needs, or special interests..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-red-600 font-medium">{formError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shadow-xs"
                >
                  Submit Booking Request (Demo)
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
