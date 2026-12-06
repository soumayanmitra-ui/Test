import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Home, ShieldAlert, X } from 'lucide-react';
import { APP_NAV_ITEMS } from './Navbar';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-16 left-0 z-50 lg:z-30 h-screen lg:h-[calc(100vh-4rem)] w-64 bg-navy-900 text-slate-100 flex flex-col shrink-0 transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 lg:hidden">
          <span className="font-heading font-bold text-base text-white">
            Travel<span className="text-teal-400">Mate</span> Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Platform Modules
          </p>

          {APP_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Public Landing Page</span>
            </Link>
          </div>
        </div>

        {/* Emergency shortcut */}
        <div className="p-4 border-t border-white/10">
          <div className="rounded-xl bg-navy-800 border border-orange-500/30 p-3.5">
            <div className="flex items-center gap-2 text-orange-400 text-xs font-semibold mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Travel Safety Desk</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-2.5">
              India Emergency: <strong className="text-white">112</strong> • Ambulance:{' '}
              <strong className="text-white">108</strong>
            </p>
            <Link
              to="/healthcare"
              onClick={onClose}
              className="block w-full text-center py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
            >
              Open Assistance Hub
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
