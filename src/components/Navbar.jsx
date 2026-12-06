import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Compass,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  MessageSquare,
  PhoneCall,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const APP_NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Explore Places', to: '/explore', icon: Compass },
  { label: 'Interactive Map', to: '/map', icon: MapIcon },
  { label: 'Local Guides', to: '/guides', icon: Users },
  { label: 'Community', to: '/community', icon: MessageSquare },
  { label: 'Healthcare & SOS', to: '/healthcare', icon: HeartPulse },
  { label: 'My Profile', to: '/profile', icon: User },
];

export default function Navbar({ onToggleSidebar, showSidebarButton = false }) {
  const { user, logout, notifications, markAllNotificationsRead } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showSidebarButton ? (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl text-navy-900 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-xl text-navy-900 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-navy-900 flex items-center justify-center text-white shadow-xs group-hover:bg-teal-600 transition-colors">
              <Compass className="w-5 h-5 text-teal-400 group-hover:text-white transition-colors" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-navy-900 tracking-tight block leading-none">
                Travel<span className="text-teal-600">Mate</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium hidden sm:block">
                West Bengal Smart Travel
              </span>
            </div>
          </Link>
        </div>

        {/* Landing / Top links when outside sidebar layout */}
        {!showSidebarButton && (
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? 'text-teal-600 font-semibold' : 'hover:text-navy-900 transition-colors'
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/explore"
              className={({ isActive }) =>
                isActive ? 'text-teal-600 font-semibold' : 'hover:text-navy-900 transition-colors'
              }
            >
              Explore
            </NavLink>
            <NavLink
              to="/guides"
              className={({ isActive }) =>
                isActive ? 'text-teal-600 font-semibold' : 'hover:text-navy-900 transition-colors'
              }
            >
              Local Guides
            </NavLink>
            <NavLink
              to="/map"
              className={({ isActive }) =>
                isActive ? 'text-teal-600 font-semibold' : 'hover:text-navy-900 transition-colors'
              }
            >
              Interactive Map
            </NavLink>
            <NavLink
              to="/healthcare"
              className={({ isActive }) =>
                isActive ? 'text-red-600 font-semibold' : 'hover:text-red-600 transition-colors'
              }
            >
              Healthcare & SOS
            </NavLink>
          </nav>
        )}

        {/* Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/healthcare"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-semibold transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
            <span>Emergency Info</span>
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setProfileMenuOpen(false);
              }}
              aria-label="Open notifications"
              className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-navy-900 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-white" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading font-semibold text-sm text-navy-900">
                    Notifications ({unreadCount})
                  </span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-teal-600 hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="space-y-2.5 max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-2.5 rounded-xl text-xs border ${
                        n.read
                          ? 'bg-slate-50 border-slate-100 text-slate-600'
                          : 'bg-teal-50/60 border-teal-100 text-navy-900'
                      }`}
                    >
                      <div className="font-semibold mb-0.5">{n.title}</div>
                      <p className="text-slate-600">{n.message}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile / Auth */}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-navy-900 text-white text-xs font-semibold flex items-center justify-center">
                  {user.name
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-navy-900 leading-none">{user.name}</p>
                  <p className="text-[10px] text-teal-600 font-medium mt-0.5">{user.role}</p>
                </div>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-navy-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <LayoutDashboard className="w-4 h-4 text-teal-600" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <User className="w-4 h-4 text-teal-600" />
                    <span>My Profile & Bookings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setProfileMenuOpen(false);
                      if (location.pathname === '/profile') navigate('/login');
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-navy-900 hover:bg-slate-100 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu for public landing navbar */}
      {!showSidebarButton && mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {APP_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-teal-50 text-teal-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </header>
  );
}
