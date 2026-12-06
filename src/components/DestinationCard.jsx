import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, MapPin, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export default function DestinationCard({ destination }) {
  const { savedDestinationIds, toggleSaveDestination } = useApp();
  const isSaved = savedDestinationIds.includes(destination.id);

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <SmartImage
          src={destination.image}
          alt={destination.name}
          fallbackTitle={destination.name}
          fallbackSubtitle={`${destination.location}, West Bengal`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-navy-900/85 text-white backdrop-blur-xs">
            {destination.category}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleSaveDestination(destination.id, destination.name)}
          aria-label={isSaved ? `Remove ${destination.name} from saved` : `Save ${destination.name}`}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-xs ${
            isSaved
              ? 'bg-teal-600 text-white'
              : 'bg-white/90 text-navy-900 hover:bg-white'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-heading font-semibold text-base text-navy-900 leading-snug line-clamp-1">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 bg-orange-50 text-orange-600 px-2 py-0.5 rounded-md text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
            <span>{destination.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
          <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          <span>
            {destination.location}, {destination.district}
          </span>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1">
          {destination.shortDescription}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="text-xs text-slate-400">
            {destination.reviewCount} demo reviews
          </span>
          <Link
            to={`/destinations/${destination.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
