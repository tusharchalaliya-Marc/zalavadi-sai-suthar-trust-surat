import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ForgotPassword() {
  const { t, isGujarati } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shadow-soft">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-extrabold text-navy-950">
          {isGujarati ? 'પાસવર્ડ પુનઃપ્રાપ્તિ' : 'Reset Password'}
        </h1>
        <p className="text-xs text-slate-500">
          {isGujarati ? 'આપનો નોંધાયેલ ઈમેલ એડ્રેસ દાખલ કરો' : 'Enter your registered email address'}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-elevated space-y-4">
        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-navy-950">પાસવર્ડ રીસેટ લિંક મોકલાઈ!</h3>
            <p className="text-xs text-slate-600">
              અમે <strong>{email}</strong> પર પાસવર્ડ બદલવાની સૂચના મોકલી દીધી છે. કૃપા કરી તમારું ઇનબોક્સ તપાસો.
            </p>
            <div className="pt-2">
              <Link to="/login" className="text-xs font-bold text-navy-950 hover:underline">
                લૉગિન પેજ પર પાછા જાઓ
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">{t('email')} *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@gmail.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm hover:bg-navy-900 transition shadow-md"
            >
              પાસવર્ડ રીસેટ લિંક મોકલો
            </button>

            <div className="text-center pt-2">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-navy-950">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>લૉગિન પર પાછા ફરો</span>
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
