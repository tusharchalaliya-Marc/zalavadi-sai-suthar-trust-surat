import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, ShieldAlert, ArrowRight, Home, Phone, User as UserIcon } from 'lucide-react';

export default function ProtectedRoute({ children, requiredRole, requireApproved = false }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-gold-500 animate-spin mb-4" />
        <p className="text-slate-600 font-medium">સત્ર ચકાસણી થઈ રહી છે... (Verifying session)</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          authMessage: 'સમાજ ડિરેક્ટરી અને સુવિધાઓ ફક્ત નોંધાયેલા સભ્યો માટે જ ઉપલબ્ધ છે. કૃપા કરી પ્રવેશ કરો (Sign In).',
        }}
        replace
      />
    );
  }

  if (requiredRole) {
    const isAuthorized =
      user.role === 'super_admin' ||
      (Array.isArray(requiredRole) ? requiredRole.includes(user.role) : user.role === requiredRole);

    if (!isAuthorized) {
      return <Navigate to="/" replace />;
    }
  }

  // Check Admin Approval requirement for community features
  if (requireApproved) {
    const isAdmin = user.role === 'admin' || user.role === 'super_admin';
    const isApproved = user.status === 'approved' || user.memberProfile?.status === 'approved';

    if (!isAdmin && !isApproved) {
      return (
        <div className="min-h-[70vh] max-w-2xl mx-auto px-4 py-16 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-amber-300 shadow-elevated text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-inner">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900 inline-block">
                વહીવટી ચકાસણી પ્રક્રિયા હેઠળ (Admin Verification Pending)
              </span>
              <h2 className="text-2xl font-extrabold text-navy-950">
                સંચાલક મંડળની મંજૂરી બાકી છે
              </h2>
              <p className="text-xs text-slate-500">
                ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત
              </p>
            </div>

            <div className="bg-amber-50/80 rounded-2xl p-4 text-xs text-amber-950 leading-relaxed text-left border border-amber-200/60 space-y-2">
              <p className="font-semibold">જ્ઞાતિજનોની સુરક્ષા અને પ્રાઇવસી માટે નિયમ:</p>
              <p>
                સમાજ ડિરેક્ટરી, પારિવારિક વૃક્ષ અને વ્યવસાય (વેપાર) વિગતો ફક્ત સંચાલક મંડળ દ્વારા <strong>માન્ય (Approved)</strong> થયેલા સભ્યો માટે જ ઉપલબ્ધ છે.
              </p>
              <p>
                આપનું એકાઉન્ટ (<strong>{user.email}</strong>) નોંધાયેલું છે અને વહીવટી કમિટી દ્વારા ચકાસણી હેઠળ છે. મંજૂરી મળતાં જ આપને તમામ સુવિધાઓનો સંપૂર્ણ પ્રવેશ મળી જશે.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/dashboard"
                className="px-5 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition flex items-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>મારું ડેશબોર્ડ (My Profile)</span>
              </Link>

              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-slate-500" />
                <span>સંપર્ક / હેલ્પલાઇન</span>
              </Link>

              <Link
                to="/"
                className="px-4 py-2.5 rounded-xl text-slate-500 font-medium text-xs hover:text-navy-950 transition flex items-center gap-1.5"
              >
                <Home className="w-4 h-4" />
                <span>મુખ્ય પૃષ્ઠ</span>
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  return children;
}
