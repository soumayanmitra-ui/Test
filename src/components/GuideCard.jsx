import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CalendarCheck, Languages, MapPin, MessageSquare, Star } from 'lucide-react';
import SmartImage from './SmartImage';

export default function GuideCard({ guide, onContact }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 p-5 flex flex-col">
      <div className="flex items-start gap-4 mb-4">
        <SmartImage
          src={guide.avatar}
          alt={guide.name}
          fallbackTitle={guide.name}
          variant="avatar"
          className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-slate-200"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading font-semibold text-base text-navy-900 truncate">
              {guide.name}
            </h3>
            <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2 py-0.5 rounded-md text-xs font-semibold shrink-0">
              <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>{guide.rating.toFixed(1)}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>{guide.location}, West Bengal</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
            <Award className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span>{guide.experienceYears} years experience</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-600 line-clamp-2 mb-3">{guide.shortIntro}</p>

      <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-3">
        <Languages className="w-3.5 h-3.5 text-teal-600 shrink-0" />
        <span className="truncate">{guide.languages.join(', ')}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4 flex-1 content-start">
        {guide.specialties.map((spec) => (
          <span
            key={spec}
            className="px-2.5 py-1 rounded-lg bg-slate-100 text-navy-900 text-xs font-medium"
          >
            {spec}
          </span>
        ))}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onContact && onContact(guide)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:border-navy-900/30 hover:bg-slate-50 text-navy-900 text-xs font-semibold transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Contact</span>
        </button>
        <Link
          to={`/guides/${guide.id}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>Book Guide</span>
        </Link>
      </div>
    </article>
  );
}
