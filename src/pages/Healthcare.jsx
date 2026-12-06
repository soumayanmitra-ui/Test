import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Building2,
  HeartPulse,
  MapPin,
  PhoneCall,
  Pill,
  Search,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ServiceCard from '../components/ServiceCard';
import MapComponent from '../components/MapComponent';
import { hospitals } from '../data/hospitals';
import { doctors } from '../data/doctors';
import { pharmacies } from '../data/pharmacies';

const EMERGENCY_CONTACTS = [
  {
    title: 'All-in-One National Emergency',
    number: '112',
    note: 'Police, Fire & Medical emergency helpline across India',
  },
  {
    title: 'Public Ambulance Helpline',
    number: '108 / 102',
    note: 'State emergency medical & maternal ambulance service',
  },
  {
    title: 'Police Control Room',
    number: '100',
    note: 'Local law enforcement & traveller safety assistance',
  },
  {
    title: 'West Bengal Tourist Support (Demo)',
    number: '1800 212 1655',
    note: 'Demonstration reference for regional tourist enquiries',
  },
];

export default function Healthcare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialTab = searchParams.get('tab') || 'hospitals';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['hospitals', 'doctors', 'pharmacies'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const locations = useMemo(() => {
    const all = [
      ...hospitals.map((h) => h.location),
      ...doctors.map((d) => d.location),
      ...pharmacies.map((p) => p.location),
    ];
    return ['All', ...Array.from(new Set(all))];
  }, []);

  const filteredHospitals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return hospitals.filter((h) => {
      const matchLoc = locationFilter === 'All' || h.location === locationFilter;
      const matchQ =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q) ||
        h.services.some((s) => s.toLowerCase().includes(q));
      return matchLoc && matchQ;
    });
  }, [search, locationFilter]);

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return doctors.filter((d) => {
      const matchLoc = locationFilter === 'All' || d.location === locationFilter;
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.specialisation.toLowerCase().includes(q) ||
        d.clinicOrHospital.toLowerCase().includes(q);
      return matchLoc && matchQ;
    });
  }, [search, locationFilter]);

  const filteredPharmacies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pharmacies.filter((p) => {
      const matchLoc = locationFilter === 'All' || p.location === locationFilter;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q));
      return matchLoc && matchQ;
    });
  }, [search, locationFilter]);

  const emergencyMapMarkers = useMemo(() => {
    return [
      ...filteredHospitals.map((h) => ({
        id: h.id,
        name: h.name,
        category: 'Hospitals',
        location: h.location,
        description: h.address,
        contact: h.contact,
        coordinates: h.coordinates,
      })),
      ...filteredPharmacies.map((p) => ({
        id: p.id,
        name: p.name,
        category: 'Pharmacies',
        location: p.location,
        description: p.operatingHours,
        contact: p.contact,
        coordinates: p.coordinates,
      })),
    ];
  }, [filteredHospitals, filteredPharmacies]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Important Informational Disclaimer Banner */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-orange-950 space-y-1">
            <p className="font-semibold">
              Demonstration Healthcare & Emergency Information Notice
            </p>
            <p className="text-orange-900/90 leading-relaxed">
              TravelMate is an informational discovery platform, not a medical diagnosis system or live emergency dispatch integration. All hospital, doctor, pharmacy, and local ambulance entries below are <strong>unverified demonstration records</strong> and do not reflect real-time bed capacity, medicine stock, or ambulance availability. In a life-threatening emergency, dial <strong>112</strong> or <strong>108</strong> directly.
            </p>
          </div>
        </div>

        {/* Emergency Assistance Hub */}
        <section
          id="emergency"
          className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-navy-800"
        >
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-400/30 text-red-200 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4 text-red-300" />
                <span>Module 3 • Emergency Assistance</span>
              </div>

              <div>
                <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                  Healthcare & Emergency Support
                </h1>
                <p className="text-sm text-slate-300 mt-1.5">
                  Quick-access emergency numbers, regional referral hospitals, doctors, and pharmacies across West Bengal.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {EMERGENCY_CONTACTS.map((ec) => (
                  <div
                    key={ec.title}
                    className="bg-navy-800 border border-white/10 rounded-2xl p-4 flex flex-col justify-between"
                  >
                    <p className="text-xs text-slate-300">{ec.title}</p>
                    <p className="font-heading font-bold text-xl text-orange-400 my-1">
                      {ec.number}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">{ec.note}</p>
                  </div>
                ))}
              </div>

              <div className="bg-navy-800/80 border border-teal-500/30 rounded-2xl p-4 text-xs text-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-teal-300">
                  <PhoneCall className="w-4 h-4" />
                  <span>Ambulance & Regional Coordination Reference (Demo)</span>
                </div>
                <p className="text-slate-300">
                  Kolkata & District State Ambulance Helpline: <strong>108 / 102</strong>. For hill or delta regions (Darjeeling, Sundarbans), contact the nearest sub-divisional hospital reception directly.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl p-3 text-slate-800">
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-xs font-semibold text-navy-900 flex items-center gap-1.5">
                  <HeartPulse className="w-4 h-4 text-red-600" />
                  Nearby Emergency Facilities Map (Hospitals & Pharmacies)
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/map')}
                  className="text-xs font-semibold text-teal-600 hover:underline"
                >
                  Full Map →
                </button>
              </div>
              <MapComponent
                markers={emergencyMapMarkers}
                center={[23.6, 88.1]}
                zoom={7}
                height="320px"
              />
            </div>
          </div>
        </section>

        {/* Search, Location Filter & Directory Tabs */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => switchTab('hospitals')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  activeTab === 'hospitals'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Hospitals ({filteredHospitals.length})</span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('doctors')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  activeTab === 'doctors'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                <span>Doctors ({filteredDoctors.length})</span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('pharmacies')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  activeTab === 'pharmacies'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Pill className="w-4 h-4" />
                <span>Pharmacies ({filteredPharmacies.length})</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${activeTab}...`}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="relative sm:w-48">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  aria-label="Filter healthcare by location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === 'All' ? 'All Locations' : loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Directory Results */}
          {activeTab === 'hospitals' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredHospitals.length === 0 ? (
                <p className="col-span-full text-center text-sm text-slate-500 py-8">
                  No demonstration hospitals match your search.
                </p>
              ) : (
                filteredHospitals.map((h) => (
                  <ServiceCard key={h.id} item={h} type="hospital" />
                ))
              )}
            </div>
          )}

          {activeTab === 'doctors' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDoctors.length === 0 ? (
                <p className="col-span-full text-center text-sm text-slate-500 py-8">
                  No demonstration doctors match your search.
                </p>
              ) : (
                filteredDoctors.map((d) => (
                  <ServiceCard key={d.id} item={d} type="doctor" />
                ))
              )}
            </div>
          )}

          {activeTab === 'pharmacies' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPharmacies.length === 0 ? (
                <p className="col-span-full text-center text-sm text-slate-500 py-8">
                  No demonstration pharmacies match your search.
                </p>
              ) : (
                filteredPharmacies.map((p) => (
                  <ServiceCard key={p.id} item={p} type="pharmacy" />
                ))
              )}
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
