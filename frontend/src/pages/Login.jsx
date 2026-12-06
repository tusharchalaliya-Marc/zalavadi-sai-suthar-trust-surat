import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LogIn,
  Mail,
  Lock,
  ShieldCheck,
  User,
  Phone,
  CreditCard,
  ArrowRight,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';
import { signInWithGoogle } from '../services/firebase';

export default function Login() {
  const { t, isGujarati } = useLanguage();
  const { memberLogin, adminLogin, loginWithFirebase } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  // Two types of login tabs: 'member' or 'admin'
  const [loginType, setLoginType] = useState('member');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('type') === 'admin' || location.pathname.includes('admin')) {
      setLoginType('admin');
    }
  }, [location]);

  // Form states
  const [identifier, setIdentifier] = useState(''); // Email or Phone
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const from = location.state?.from?.pathname;

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const firebaseUser = await signInWithGoogle();
      const res = await loginWithFirebase(firebaseUser);
      success(isGujarati ? 'ગૂગલ (Firebase) વડે સફળતાપૂર્વક પ્રવેશ થયો!' : 'Signed in with Google (Firebase) successfully!');
      if (res.user?.role === 'admin' || res.user?.role === 'super_admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('[Firebase Login Error]', err);
      let userFriendlyMsg = err.message;
      if (
        err.code === 'auth/operation-not-allowed' ||
        err.code === 'auth/operation-not-supported-in-this-app' ||
        err.code === 'auth/configuration-not-found' ||
        (err.message && err.message.includes('OPERATION_NOT_ALLOWED'))
      ) {
        userFriendlyMsg = isGujarati
          ? 'Firebase Console માં Google Sign-in સક્રિય (Enable) કરવાનું બાકી છે. કૃપા કરી Firebase Console > Authentication > Sign-in method માં જઈ Google ને Enable કરો.'
          : 'Google sign-in is not enabled yet in your Firebase Console. Please enable Google under Authentication > Sign-in method.';
      } else if (err.code === 'auth/popup-closed-by-user') {
        userFriendlyMsg = isGujarati ? 'ગૂગલ લૉગિન વિન્ડો બંધ કરવામાં આવી.' : 'Google sign-in window was closed.';
      } else if (err.code === 'auth/unauthorized-domain') {
        userFriendlyMsg = isGujarati
          ? 'આ ડોમેન Firebase માં માન્ય નથી. Firebase Console ➔ Authentication ➔ Settings ➔ Authorized domains માં localhost ઉમેરો.'
          : 'This domain is not authorized in Firebase Console > Authentication > Settings > Authorized domains.';
      }
      error(userFriendlyMsg || (isGujarati ? 'ગૂગલ પ્રવેશ નિષ્ફળ રહ્યો' : 'Google sign-in failed'));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier || !password) {
      error(isGujarati ? 'કૃપા કરી વિગત અને પાસવર્ડ દાખલ કરો' : 'Please provide credentials and password');
      return;
    }

    setLoading(true);
    try {
      if (loginType === 'admin') {
        const res = await adminLogin(identifier, password);
        success(isGujarati ? 'વહીવટી પેનલમાં સ્વાગત છે!' : 'Welcome to the Administration Panel!');
        navigate(from || '/admin');
      } else {
        const res = await memberLogin(identifier, password);
        success(isGujarati ? 'સભ્ય પ્રવેશ સફળ રહ્યો!' : 'Logged in successfully!');
        if (res.user.role === 'admin' || res.user.role === 'super_admin') {
          navigate('/admin');
        } else {
          navigate(from || '/dashboard');
        }
      }
    } catch (err) {
      error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[520px] mx-auto px-gutter-md py-section-sm sm:py-section-lg space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-white border border-outline p-1 flex items-center justify-center overflow-hidden">
          <img
            src="/logo.jpg"
            alt="ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ લોગો"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-primary">
          {isGujarati ? 'સમાજ પોર્ટલ પ્રવેશ (Login)' : 'Sign In to Samaj Portal'}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          {isGujarati ? 'ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત' : 'Zalavadi Sai Suthar Charitable Trust Surat'}
        </p>
      </div>

      {/* Two Types of Login Selector Pills */}
      <div className="bg-surface-container p-1 rounded border border-outline-subtle grid grid-cols-2 gap-1 font-label text-label-md">
        <button
          type="button"
          onClick={() => {
            setLoginType('member');
            setIdentifier('');
            setPassword('');
          }}
          className={`min-h-[48px] px-3 rounded transition-colors flex items-center justify-center gap-2 ${loginType === 'member'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface hover:text-primary'
            }`}
        >
          <User className="w-4 h-4" />
          <span>{isGujarati ? '૧. સભ્ય પ્રવેશ' : '1. Member Login'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setLoginType('admin');
            setIdentifier('');
            setPassword('');
          }}
          className={`min-h-[48px] px-3 rounded transition-colors flex items-center justify-center gap-2 ${loginType === 'admin'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface hover:text-primary'
            }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{isGujarati ? '૨. સંચાલક પ્રવેશ' : '2. Admin Login'}</span>
        </button>
      </div>

      {/* Redirect Notice if user was redirected from restricted community page */}
      {location.state?.authMessage && (
        <div className="p-gutter-md rounded bg-warning-container border border-warning/40 text-on-warning-container font-body text-label-md flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-warning shrink-0" />
          <span>{location.state.authMessage}</span>
        </div>
      )}

      {/* Main Login Card */}
        <div className="liquid-glass rounded p-gutter-lg sm:p-gutter-xl space-y-5 animate-fade-in-up">
          <div className="border-b pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-navy-950">
                {loginType === 'member'
                  ? (isGujarati ? 'સભ્ય પ્રવેશ (Member Portal)' : 'Registered Member Login')
                  : (isGujarati ? 'સંચાલક વહીવટી પ્રવેશ (Admin Portal)' : 'Administrator Portal Login')}
              </h2>
              <p className="text-[11px] text-slate-500">
                {loginType === 'member'
                  ? (isGujarati ? 'ઈમેલ આઈડી અથવા મોબાઈલ નંબર વડે પ્રવેશ' : 'Login using Email Address or Mobile Number')
                  : (isGujarati ? 'સુપર એડમિન અને કારોબારી સમિતિ અધિકૃત' : 'Strictly for Super Admins & Committee')}
              </p>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${loginType === 'admin' ? 'bg-navy-950 text-gold-400' : 'bg-gold-100 text-gold-900'
              }`}>
              {loginType === 'admin' ? 'Admin' : 'Member'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {loginType === 'member'
                  ? (isGujarati ? 'ઈમેલ આઈડી અથવા મોબાઈલ નંબર *' : 'Email Address or Mobile Number *')
                  : (isGujarati ? 'એડમિન ઈમેલ એડ્રેસ *' : 'Admin Email Address *')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    loginType === 'member'
                      ? (isGujarati ? 'તમારું ઈમેલ આઈડી (દા.ત. member@gmail.com) અથવા મોબાઈલ' : 'Your Email (e.g. member@gmail.com) or Mobile')
                      : 'admin@zalawadisuthartrust.org'
                  }
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-700">{isGujarati ? 'પાસવર્ડ' : 'Password'} *</label>
                <Link to="/forgot-password" className="text-[11px] font-semibold text-gold-600 hover:underline">
                  {isGujarati ? 'પાસવર્ડ ભૂલી ગયા?' : 'Forgot password?'}
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm hover:bg-navy-900 transition flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
              <span>
                {loading
                  ? t('loading')
                  : loginType === 'admin'
                    ? (isGujarati ? 'સંચાલક પ્રવેશ કરો' : 'Login as Admin')
                    : (isGujarati ? 'સભ્ય પ્રવેશ કરો' : 'Login as Member')}
              </span>
            </button>
          </form>

          {/* Google Sign-In Button */}
          {loginType === 'member' && (
            <div className="space-y-3 pt-1">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                  {isGujarati ? 'અથવા Google વડે પ્રવેશ' : 'OR CONTINUE WITH GOOGLE'}
                </span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 transition flex items-center justify-center gap-2.5 text-xs font-bold text-slate-700 shadow-xs disabled:opacity-50"
              >
                {googleLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-navy-950" />
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                )}
                <span>
                  {googleLoading
                    ? t('loading')
                    : isGujarati
                      ? 'Google વડે સાઇન ઇન કરો'
                      : 'Sign in with Google'}
                </span>
              </button>
            </div>
          )}

          {/* Footer links */}
          <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100 flex items-center justify-between">
            <Link to="/register" className="font-bold text-navy-900 hover:text-gold-600 underline">
              {isGujarati ? 'નવી સભ્ય નોંધણી (Register)' : 'New Registration'}
            </Link>
            <Link to="/admin/login" className="font-bold text-gold-600 hover:underline">
              {isGujarati ? 'સંચાલક પોર્ટલ →' : 'Dedicated Admin Portal →'}
            </Link>
          </div>
        </div>
      </div>
      );
}
