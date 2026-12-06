import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastBanner() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const isInfo = toast.type === 'info';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full px-4 sm:px-0">
      <div
        className={`flex items-start gap-3 p-4 rounded-2xl shadow-xl border ${
          isInfo
            ? 'bg-navy-900 border-navy-700 text-white'
            : 'bg-teal-700 border-teal-600 text-white'
        }`}
      >
        {isInfo ? (
          <Info className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-teal-200 shrink-0 mt-0.5" />
        )}
        <p className="text-xs sm:text-sm font-medium flex-1 leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-white/80 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
