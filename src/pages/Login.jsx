import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Lock, Mail, ShieldCheck, UserCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ToastBanner from '../components/ToastBanner';
import { useApp } from '../context/AppContext';
import { getAuthModeLabel } from '../services/supabaseClient';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('aarav.traveller@travelmate.demo');
  const [password, setPassword] = useState('demo1234');
  const [role, setRole] = useState('Traveller');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 4) {
      setError('Please enter a valid email and password (minimum 4 characters).');
      return;
    }
    setError('');
    login({ email: email.trim(), role });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm max-w-md w-full p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-white flex items-center justify-center">
              <Compass className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-navy-900">
                Sign in to TravelMate
              </h1>
              <p className="text-xs text-slate-500">{getAuthModeLabel()}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Account Role
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Traveller', 'Local Guide'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                      role === r
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          </form>

          <div className="mt-5 p-3 rounded-xl bg-teal-50 border border-teal-100 text-[11px] text-teal-900 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <span>
              Prototype Demo: Local session storage simulates Supabase Auth until live project keys are configured.
            </span>
          </div>

          <p className="text-xs text-center text-slate-600 mt-5">
            New to TravelMate?{' '}
            <Link to="/register" className="text-teal-600 font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
      <Footer />
      <ToastBanner />
    </div>
  );
}
