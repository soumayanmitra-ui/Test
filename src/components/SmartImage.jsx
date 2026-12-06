import React, { useState } from 'react';
import { Compass, MapPin, User } from 'lucide-react';

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  variant = 'destination', // 'destination' | 'avatar' | 'post'
}) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    if (variant === 'avatar') {
      const initials = (fallbackTitle || alt || 'TM')
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
      return (
        <div
          className={`flex items-center justify-center bg-navy-900 text-white font-heading font-semibold select-none ${className}`}
          aria-label={alt}
        >
          {initials || <User className="w-6 h-6 text-teal-400" />}
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 text-slate-500 p-4 text-center select-none ${className}`}
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-xl bg-navy-900/10 text-navy-900 flex items-center justify-center mb-2">
          {variant === 'post' ? <MapPin className="w-5 h-5 text-teal-600" /> : <Compass className="w-5 h-5 text-teal-600" />}
        </div>
        <p className="text-xs font-semibold text-navy-900 line-clamp-1">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
