import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, HeartPulse, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white">
                <Compass className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-lg text-white">
                Travel<span className="text-teal-400">Mate</span>
              </span>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed mb-3">
              Smart Travel Discovery & Local Assistance Platform. Explore More. Connect Locally. Travel Safely.
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Initial Regional Focus: West Bengal, India (Demonstration Prototype)</span>
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm text-white mb-3">Modules</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/explore" className="hover:text-teal-400 transition-colors">
                  Explore Destinations
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-teal-400 transition-colors">
                  Interactive Map
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-teal-400 transition-colors">
                  Local Guide Finder
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-teal-400 transition-colors">
                  Travel Community
                </Link>
              </li>
              <li>
                <Link to="/healthcare" className="hover:text-teal-400 transition-colors">
                  Healthcare & Emergency Info
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm text-white mb-3">
              Safety Notice
            </h4>
            <div className="rounded-xl bg-navy-800 border border-white/10 p-3 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-1.5 text-teal-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Demonstration Data</span>
              </div>
              <p className="leading-relaxed text-[11px] text-slate-400">
                Listings for hospitals, doctors, pharmacies, and guides are demonstration records. TravelMate is an information tool, not a live dispatch or medical diagnosis system.
              </p>
              <Link
                to="/healthcare"
                className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-semibold text-[11px]"
              >
                <HeartPulse className="w-3.5 h-3.5" />
                <span>View Helplines</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>TravelMate Engineering Prototype • React, Tailwind CSS, Leaflet, FastAPI-Ready</p>
          <p>All map tiles &copy; OpenStreetMap contributors</p>
        </div>
      </div>
    </footer>
  );
}
