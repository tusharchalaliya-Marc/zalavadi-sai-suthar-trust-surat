import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, User, AlertTriangle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';

export default function AdminLogin() {
  const { t, isGujarati } = useLanguage();
  const { adminLogin } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      error(isGujarati ? 'કૃપા કરી એડમિન ઈમેલ અને પાસવર્ડ દાખલ કરો' : 'Email and password required');
      return;
    }

    setLoading(true);
    try {
      const res = await adminLogin(email, password);
      success(isGujarati ? 'વહીવટી પેનલમાં સ્વાગત છે!' : 'Welcome to the Administration Panel!');
      navigate('/admin');
    } catch (err) {
      error(err.message || 'Administrative authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-navy-950/5 via-slate-50 to-slate-100">
      <div className="max-w-md w-full space-y-6">
        {/* Admin Emblem & Title */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-navy-950 text-gold-400 border-2 border-gold-400 flex items-center justify-center shadow-elevated">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-navy-950 text-gold-400 text-xs font-bold uppercase tracking-wider">
            સંચાલક વહીવટી પ્રવેશ • ADMIN PORTAL
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            {isGujarati ? 'સમાજ વહીવટી નિયંત્રણ પેનલ' : 'Administrative Control Login'}
          </h1>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {isGujarati
              ? 'ફક્ત સુપર એડમિન, સમાજ સંચાલક અને કારોબારી સભ્યો માટે અધિકૃત'
              : 'Strictly authorized for Super Admins, Society Admins & Committee Members.'}
          </p>
        </div>

        {/* Admin Login Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/80 shadow-elevated space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {isGujarati ? 'એડમિન ઈમેલ એડ્રેસ' : 'Administrative Email'} *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zalawadisuthartrust.org"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-950"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {isGujarati ? 'સુરક્ષિત પાસવર્ડ (Password)' : 'Administrative Password'} *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-navy-950"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-navy-950 text-gold-400 hover:bg-navy-900 font-bold text-sm transition flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{loading ? t('loading') : (isGujarati ? 'એડમિન પ્રવેશ (Admin Login)' : 'Admin Login')}</span>
            </button>
          </form>

          {/* Switch to Member Login */}
          <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-600">
            {isGujarati ? 'સામાન્ય સભ્ય છો?' : 'Are you a community member?'}{' '}
            <Link
              to="/login"
              className="font-bold text-navy-950 hover:text-gold-600 underline inline-flex items-center gap-1"
            >
              <span>{isGujarati ? 'સભ્ય પ્રવેશ (Member Login) પર જાઓ' : 'Go to Member Login'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
