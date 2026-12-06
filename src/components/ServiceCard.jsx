import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Navigation, Phone, ShieldAlert, Stethoscope, Building2, Pill } from 'lucide-react';

export default function ServiceCard({ item, type = 'hospital' }) {
  const navigate = useNavigate();

  const iconMap = {
    hospital: <Building2 className="w-5 h-5 text-red-600" />,
    doctor: <Stethoscope className="w-5 h-5 text-teal-600" />,
    pharmacy: <Pill className="w-5 h-5 text-emerald-600" />,
  };

  const badgeStyles = {
    hospital: 'bg-red-50 text-red-700 border-red-200',
    doctor: 'bg-teal-50 text-teal-700 border-teal-200',
    pharmacy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  const handleDirections = () => {
    const [lat, lng] = item.coordinates || [22.5726, 88.3639];
    navigate(`/map?lat=${lat}&lng=${lng}&name=${encodeURIComponent(item.name)}`);
  };

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
            {iconMap[type]}
          </div>
          <div>
            <h3 className="font-heading font-semibold text-base text-navy-900 leading-snug">
              {item.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {type === 'doctor' ? item.specialisation : item.type || 'Medical Store'}
            </p>
          </div>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${badgeStyles[type]}`}
        >
          Demo Listing
        </span>
      </div>

      <div className="space-y-2 text-xs text-slate-600 mb-4 flex-1">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
          <span>
            {type === 'doctor'
              ? `${item.clinicOrHospital} — ${item.location}, ${item.district}`
              : `${item.address}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-navy-900 shrink-0" />
          <span className="font-medium text-navy-900">{item.contact}</span>
        </div>

        {item.operatingHours && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500 shrink-0" />
            <span>{item.operatingHours}</span>
          </div>
        )}

        {item.timings && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500 shrink-0" />
            <span>{item.timings}</span>
          </div>
        )}

        {item.emergencyLine && (
          <div className="flex items-center gap-2 text-red-700 font-medium">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Emergency: {item.emergencyLine}</span>
          </div>
        )}
      </div>

      {item.services && item.services.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {item.services.map((srv) => (
            <span
              key={srv}
              className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
            >
              {srv}
            </span>
          ))}
        </div>
      )}

      {item.languages && (
        <p className="text-[11px] text-slate-500 mb-3">
          Languages: {item.languages.join(', ')}
        </p>
      )}

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-400">{item.location}</span>
        <button
          type="button"
          onClick={handleDirections}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>View on Map</span>
        </button>
      </div>
    </article>
  );
}
