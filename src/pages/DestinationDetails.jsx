import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Compass,
  Landmark,
  Map as MapIcon,
  MapPin,
  Star,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import SmartImage from '../components/SmartImage';
import MapComponent from '../components/MapComponent';
import ServiceCard from '../components/ServiceCard';
import GuideCard from '../components/GuideCard';
import ReviewSection from '../components/ReviewSection';
import { destinations } from '../data/destinations';
import { hospitals } from '../data/hospitals';
import { pharmacies } from '../data/pharmacies';
import { guides } from '../data/guides';
import { useApp } from '../context/AppContext';

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedDestinationIds, toggleSaveDestination, showToast } = useApp();
  const [contactModalGuide, setContactModalGuide] = useState(null);
  const [quickMessage, setQuickMessage] = useState('');

  const destination = destinations.find((d) => d.id === id);

  if (!destination) {
    return (
      <AppLayout>
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <h1 className="font-heading font-bold text-xl text-navy-900">
            Destination not found
          </h1>
          <p className="text-sm text-slate-500 mt-2 mb-5">
            The requested destination could not be found in the West Bengal catalogue.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explore</span>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const isSaved = savedDestinationIds.includes(destination.id);

  // Match nearby hospitals, pharmacies, and guides
  const nearbyHospitals = hospitals.filter(
    (h) => h.destinationId === destination.id || h.location === destination.location
  );
  const displayHospitals = nearbyHospitals.length ? nearbyHospitals : hospitals.slice(0, 2);

  const nearbyPharmacies = pharmacies.filter(
    (p) => p.destinationId === destination.id || p.location === destination.location
  );
  const displayPharmacies = nearbyPharmacies.length ? nearbyPharmacies : pharmacies.slice(0, 2);

  const localGuides = guides.filter((g) => g.destinationIds.includes(destination.id));
  const displayGuides = localGuides.length ? localGuides : guides.slice(0, 2);

  const mapMarkers = [
    {
      id: destination.id,
      name: destination.name,
      category: 'Destinations',
      location: destination.location,
      description: destination.shortDescription,
      coordinates: destination.coordinates,
    },
    ...displayHospitals.map((h) => ({
      id: h.id,
      name: h.name,
      category: 'Hospitals',
      location: h.location,
      description: h.address,
      contact: h.contact,
      coordinates: h.coordinates,
    })),
    ...displayPharmacies.map((p) => ({
      id: p.id,
      name: p.name,
      category: 'Pharmacies',
      location: p.location,
      description: p.operatingHours,
      contact: p.contact,
      coordinates: p.coordinates,
    })),
  ];

  const handleSendQuickMessage = (e) => {
    e.preventDefault();
    if (!quickMessage.trim()) return;
    showToast(`Message sent to ${contactModalGuide.name} (Demo simulation)`);
    setQuickMessage('');
    setContactModalGuide(null);
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Top Back Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSaveDestination(destination.id, destination.name)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                isSaved
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : 'bg-white border-slate-200 text-navy-900 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved to Trip' : 'Save Destination'}</span>
            </button>
            <Link
              to={`/map?lat=${destination.coordinates[0]}&lng=${destination.coordinates[1]}&name=${encodeURIComponent(
                destination.name
              )}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
            >
              <MapIcon className="w-4 h-4 text-teal-400" />
              <span>Open Full Map</span>
            </Link>
          </div>
        </div>

        {/* Hero Card */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-7 h-72 sm:h-96 bg-slate-100 relative">
              <SmartImage
                src={destination.image}
                alt={destination.name}
                fallbackTitle={destination.name}
                fallbackSubtitle={`${destination.location}, ${destination.district}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-navy-900/90 text-white text-xs font-semibold">
                {destination.category}
              </span>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-teal-700 font-semibold mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {destination.location}, {destination.district} District, West Bengal
                  </span>
                </div>

                <h1 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 leading-tight mb-3">
                  {destination.name}
                </h1>

                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 text-xs font-bold">
                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                    <span>{destination.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {destination.reviewCount} demonstration reviews
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {destination.description}
                </p>
              </div>

              <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-teal-800 text-xs font-semibold mb-1">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <span>Best Time to Visit</span>
                </div>
                <p className="text-xs text-slate-700">{destination.bestTimeToVisit}</p>
              </div>
            </div>
          </div>
        </section>

        {/* History, Activities & Map */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-navy-900 mb-3">
                <Landmark className="w-5 h-5 text-teal-600" />
                <h2 className="font-heading font-semibold text-lg">
                  Historical & Cultural Context
                </h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {destination.historyAndCulture}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                <h3 className="font-heading font-semibold text-base text-navy-900 mb-3 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-teal-600" />
                  <span>Nearby Attractions</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {destination.nearbyAttractions.map((attr) => (
                    <li key={attr} className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>{attr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                <h3 className="font-heading font-semibold text-base text-navy-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>Suggested Activities</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {destination.suggestedActivities.map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-heading font-semibold text-base text-navy-900">
                  Location & Nearby Medical Pins
                </h2>
                <p className="text-xs text-slate-500">
                  OpenStreetMap view with nearby hospital & pharmacy markers
                </p>
              </div>
            </div>
            <div className="flex-1 min-h-[320px]">
              <MapComponent
                markers={mapMarkers}
                center={destination.coordinates}
                zoom={12}
                height="340px"
              />
            </div>
          </div>
        </section>

        {/* Nearby Healthcare */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-semibold text-lg text-navy-900">
                Nearby Hospitals & Pharmacies (Demonstration Directory)
              </h2>
              <p className="text-xs text-slate-500">
                Informational reference near {destination.location} — verify live status directly.
              </p>
            </div>
            <Link to="/healthcare" className="text-xs font-semibold text-teal-600 hover:underline">
              Open Full Healthcare Hub →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayHospitals.map((h) => (
              <ServiceCard key={h.id} item={h} type="hospital" />
            ))}
            {displayPharmacies.map((p) => (
              <ServiceCard key={p.id} item={p} type="pharmacy" />
            ))}
          </div>
        </section>

        {/* Available Local Guides */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-semibold text-lg text-navy-900">
                Available Local Guides for {destination.location}
              </h2>
              <p className="text-xs text-slate-500">
                Connect with regional experts for safe and insightful tours
              </p>
            </div>
            <Link to="/guides" className="text-xs font-semibold text-teal-600 hover:underline">
              Browse All Guides →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayGuides.map((g) => (
              <GuideCard
                key={g.id}
                guide={g}
                onContact={(selected) => setContactModalGuide(selected)}
              />
            ))}
          </div>
        </section>

        {/* Reviews */}
        <ReviewSection
          targetType="destination"
          targetId={destination.id}
          targetName={destination.name}
        />
      </div>

      {/* Quick Contact Modal */}
      {contactModalGuide && (
        <div className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-heading font-semibold text-lg text-navy-900 mb-1">
              Message {contactModalGuide.name}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {contactModalGuide.location} • Speaks {contactModalGuide.languages.join(', ')}
            </p>
            <form onSubmit={handleSendQuickMessage} className="space-y-3">
              <textarea
                rows={4}
                required
                value={quickMessage}
                onChange={(e) => setQuickMessage(e.target.value)}
                placeholder={`Ask ${contactModalGuide.name} about availability or custom itineraries in ${destination.location}...`}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setContactModalGuide(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
                >
                  Send Message (Demo)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
