import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, CheckCircle2, ShieldCheck, ArrowRight, Loader2, Home, User, Lock, Heart, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';
import { signInWithGoogle } from '../services/firebase';

export default function Register() {
  const { t, isGujarati } = useLanguage();
  const { register, loginWithFirebase } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // 1) સભ્યપદ નું પૂરું નામ
    fullNameGujarati: '',
    fullNameEnglish: '',
    // 2) મુખ્ય સભ્ય સાથે સંબંધ
    relationshipWithHead: '',
    // 3) જન્મ તારીખ / ઉંમર
    dob: '',
    age: '',
    // 4) મોસાળ અટક / પિયર અટક
    mosalAtak: '',
    // 5) અભ્યાસ
    education: '',
    // 6) હાલની પ્રવૃત્તિ
    profession: '',
    // 7) વૈવાહિક દરજ્જો
    maritalStatus: '',
    // 8) બ્લડ ગ્રૂપ
    bloodGroup: '',
    gender: '',
    // Family & Cultural Details
    nativeVillage: '',
    kuldevi: '',
    currentCity: '',
    familyAddress: '',
    address: '',
    sameAddress: true,
    // Login Details
    phone: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    try {
      const firebaseUser = await signInWithGoogle();
      const res = await loginWithFirebase(firebaseUser);
      success(isGujarati ? 'Google એકાઉન્ટ વડે સફળતાપૂર્વક નોંધણી થઈ ગઈ!' : 'Registered with Google successfully!');
      if (res.user?.role === 'admin' || res.user?.role === 'super_admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('[Google Sign-Up Error]', err);
      let userFriendlyMsg = err.message;
      if (
        err.code === 'auth/operation-not-allowed' ||
        err.code === 'auth/operation-not-supported-in-this-app' ||
        err.code === 'auth/configuration-not-found' ||
        (err.message && err.message.includes('OPERATION_NOT_ALLOWED'))
      ) {
        userFriendlyMsg = isGujarati
          ? 'Firebase Console માં Google Sign-in સક્રિય (Enable) કરવાનું બાકી છે. કૃપા કરી Firebase Console > Authentication > Sign-in method માં જઈ Google ને Enable કરો.'
          : 'Google sign-in is not enabled yet in your Firebase Console.';
      } else if (err.code === 'auth/popup-closed-by-user') {
        userFriendlyMsg = isGujarati ? 'Google વિન્ડો બંધ કરવામાં આવી.' : 'Google sign-in window was closed.';
      }
      error(userFriendlyMsg || (isGujarati ? 'Google નોંધણી નિષ્ફળ રહી' : 'Google sign-up failed'));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.fullNameGujarati ||
      !formData.fullNameEnglish ||
      !formData.relationshipWithHead ||
      !formData.gender ||
      !formData.maritalStatus ||
      !formData.nativeVillage ||
      !formData.currentCity ||
      !formData.email ||
      !formData.password ||
      !formData.phone
    ) {
      error(isGujarati ? 'કૃપા કરી તમામ ફરજિયાત ખાના (*) ભરો' : 'Please fill all required fields (*)');
      return;
    }

    if (formData.password.length < 6) {
      error(isGujarati ? 'પાસવર્ડ ઓછામાં ઓછો ૬ અક્ષરનો હોવો જોઈએ' : 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        address: formData.sameAddress ? (formData.familyAddress || formData.address) : formData.address,
      };

      const res = await register(payload);
      if (res.success) {
        success(res.message);
        setRegisteredSuccess(true);
      }
    } catch (err) {
      error(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[960px] mx-auto px-gutter-md py-section-sm sm:py-section-lg space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-block px-gutter-md py-gutter-xs rounded-full bg-sand-tint text-on-sand-tint border border-outline font-label text-label-sm uppercase tracking-wider">
          {t('register')}
        </span>
        <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-primary">
          {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત - સભ્ય અને પરિવાર નોંધણી' : 'Zalavadi Sai Suthar Charitable Trust Surat - Member Registration'}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted max-w-xl mx-auto">
          {isGujarati
            ? 'મુખ્ય સભ્ય તરીકે નોંધણી કરાવવાથી આપના નામે પરિવારની ડિજિટલ નોંધણી થશે અને આપ પરિવારના સભ્યો ઉમેરી શકશો.'
            : 'Registering as the main member will create a family registry under your name, allowing you to add and manage family members.'}
        </p>
      </div>

        <div className="liquid-glass rounded p-gutter-lg sm:p-gutter-xl animate-fade-in-up">
          {registeredSuccess ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-soft">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-navy-950">નોંધણી અરજી સફળતાપૂર્વક સબમિટ થઈ!</h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                આપનું સભ્યપદ અને પરિવાર ફોર્મ સમાજ વહીવટી સમિતિની મંજૂરી (Admin Approval) અર્થે મોકલાઈ ગયું છે. આપ આપના ડેશબોર્ડમાં પ્રવેશ કરી શકો છો.
              </p>
              <div className="pt-2">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm shadow-md hover:bg-navy-900 transition"
                >
                  <span>સભ્ય ડેશબોર્ડ પર જાઓ</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Google 1-Click Sign-up Button */}
              <div className="space-y-3 pb-6 border-b border-slate-200">
                <button
                  type="button"
                  onClick={handleGoogleSignUp}
                  disabled={googleLoading}
                  className="w-full py-3 px-4 rounded-2xl border-2 border-slate-200 hover:border-gold-400 hover:bg-slate-50 transition flex items-center justify-center gap-3 text-xs sm:text-sm font-bold text-slate-800 shadow-sm disabled:opacity-50"
                >
                  {googleLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin text-navy-950" />
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                        ? 'Google વડે નોંધણી કરો (Sign Up with Google)'
                        : 'Sign up with Google'}
                  </span>
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-3 text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                    {isGujarati ? 'અથવા નીચેનું ફોર્મ ભરીને સભ્ય નોંધણી કરો' : 'OR FILL OUT REGISTRATION FORM'}
                  </span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8 text-xs">
                {/* SECTION 1: સભ્યપદ વિગત (8 Core Details) */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gold-200 text-navy-950">
                    <User className="w-5 h-5 text-gold-600" />
                    <h3 className="text-base font-extrabold">૧. સભ્યપદની વ્યક્તિગત વિગત (Member Details)</h3>
                  </div>

                  {/* 1) સભ્યપદ નું પૂરું નામ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૧. સભ્યપદ નું પૂરું નામ (ગુજરાતીમાં) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullNameGujarati}
                        onChange={(e) => setFormData({ ...formData, fullNameGujarati: e.target.value })}
                        placeholder="દા.ત. શ્રી હરેશભાઈ કેશવજીભાઈ સુથાર"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Full Name (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullNameEnglish}
                        onChange={(e) => setFormData({ ...formData, fullNameEnglish: e.target.value })}
                        placeholder="e.g. Hareshbhai Keshavjibhai Suthar"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  {/* 2) મુખ્ય સભ્ય સાથે સંબંધ & જાતિ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૨. મુખ્ય સભ્ય સાથે સંબંધ *
                      </label>
                      <select
                        required
                        value={formData.relationshipWithHead}
                        onChange={(e) => setFormData({ ...formData, relationshipWithHead: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-medium"
                      >
                        <option value="">-- પસંદ કરો (Select Relationship) --</option>
                        <option value="પોતે (મુખ્ય સભ્ય / Family Head)">પોતે (મુખ્ય સભ્ય / Family Head)</option>
                        <option value="પત્ની (Wife)">પત્ની (Wife)</option>
                        <option value="પુત્ર (Son)">પુત્ર (Son)</option>
                        <option value="પુત્રી (Daughter)">પુત્રી (Daughter)</option>
                        <option value="પિતા (Father)">પિતા (Father)</option>
                        <option value="માતા (Mother)">માતા (Mother)</option>
                        <option value="અન્ય (Other)">અન્ય (Other)</option>
                      </select>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        * પ્રથમ રજીસ્ટ્રેશન કરનાર વ્યક્તિ પરિવારના મુખ્ય સભ્ય તરીકે નોંધાશે.
                      </span>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">જાતિ (Gender) *</label>
                      <select
                        required
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="">-- પસંદ કરો (Select Gender) --</option>
                        <option value="Male">પુરુષ (Male)</option>
                        <option value="Female">મહિલા (Female)</option>
                        <option value="Other">અન્ય (Other)</option>
                      </select>
                    </div>
                  </div>

                  {/* 3) જન્મ તારીખ / ઉંમર (Not mandatory) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૩. જન્મ તારીખ (વૈકલ્પિક - Not mandatory)
                      </label>
                      <input
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ઉંમર (Age - વર્ષમાં)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        placeholder="દા.ત. 42"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  {/* 4) મોસાળ અટક OR પિયર અટક (for wife) */}
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      ૪. મોસાળ અટક અથવા પિયર અટક (પત્ની માટે)
                    </label>
                    <input
                      type="text"
                      value={formData.mosalAtak}
                      onChange={(e) => setFormData({ ...formData, mosalAtak: e.target.value })}
                      placeholder="દા.ત. પરમાર, ગોહિલ, મકવાણા, ચાવડા..."
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                    />
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      પુરુષ/બાળકો માટે મોસાળ અટક અને પરિણીત મહિલા/પત્ની માટે પિયરની અટક દાખલ કરો.
                    </span>
                  </div>

                  {/* 5) અભ્યાસ & 6) હાલની પ્રવૃત્તિ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૫. અભ્યાસ (Education)
                      </label>
                      <input
                        type="text"
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        placeholder="દા.ત. B.Com, Diploma, Graduate, B.E."
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૬. હાલની પ્રવૃત્તિ (Occupation / Profession)
                      </label>
                      <input
                        type="text"
                        value={formData.profession}
                        onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                        placeholder="દા.ત. ફર્નિચર વ્યવસાય, નોકરી, વેપાર, ગૃહિણી"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  {/* 7) વૈવાહિક દરજ્જો & 8) બ્લડ ગ્રૂપ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૭. વૈવાહિક દરજ્જો (Marital Status) *
                      </label>
                      <select
                        required
                        value={formData.maritalStatus}
                        onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="">-- પસંદ કરો (Select Marital Status) --</option>
                        <option value="પરિણીત">પરિણીત (Married)</option>
                        <option value="અપરિણીત">અપરિણીત (Unmarried / Single)</option>
                        <option value="સગાઈ થયેલ">સગાઈ થયેલ (Engaged)</option>
                        <option value="વિધુર/વિધવા">વિધુર / વિધવા (Widowed)</option>
                        <option value="છૂટાછેડા">છૂટાછેડા (Divorced)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ૮. બ્લડ ગ્રૂપ (Blood Group)
                      </label>
                      <select
                        value={formData.bloodGroup}
                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="">-- પસંદ કરો (Select Blood Group) --</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="Unknown">ખબર નથી (Unknown)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: પરિવાર અને વતનની વિગત (Family Shared Details) */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 pb-2 border-b border-gold-200 text-navy-950">
                    <Home className="w-5 h-5 text-gold-600" />
                    <div>
                      <h3 className="text-base font-extrabold">૨. પરિવાર અને વતનની વિગત (Family & Roots)</h3>
                      <p className="text-[11px] text-slate-500">આ વિગતો આપના પરિવારના તમામ સભ્યો માટે સાંકળવામાં આવશે.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        વતન / મૂળ ગામ *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nativeVillage}
                        onChange={(e) => setFormData({ ...formData, nativeVillage: e.target.value })}
                        placeholder="દા.ત. ધ્રાંગધ્રા, લીંબડી, વઢવાણ..."
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        કુળદેવી (Kuldevi) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.kuldevi}
                        onChange={(e) => setFormData({ ...formData, kuldevi: e.target.value })}
                        placeholder="દા.ત. શ્રી ચામુંડા માતાજી, મોગલ માતાજી"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        હાલનું શહેર *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.currentCity}
                        onChange={(e) => setFormData({ ...formData, currentCity: e.target.value })}
                        placeholder="દા.ત. શહેરનું નામ..."
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  {/* ઘરનું સરનામું */}
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      પરિવારના ઘરનું સરનામું (Family Home Address) *
                    </label>
                    <textarea
                      rows="2"
                      required
                      value={formData.familyAddress}
                      onChange={(e) => setFormData({ ...formData, familyAddress: e.target.value })}
                      placeholder="સોસાયટી/ફ્લેટ, વિસ્તાર, શહેર અને પિનકોડ..."
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                    ></textarea>
                  </div>

                  {/* વ્યક્તિગત સરનામું */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-800 text-xs">વ્યક્તિગત સરનામું (Personal Address)</span>
                        <p className="text-[11px] text-slate-500">જો આપ નોકરી કે અભ્યાસ અર્થે અલગ રહેતા હોવ તો વ્યક્તિગત સરનામું નોંધી શકો છો.</p>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-navy-950">
                        <input
                          type="checkbox"
                          checked={formData.sameAddress}
                          onChange={(e) => setFormData({ ...formData, sameAddress: e.target.checked })}
                          className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                        />
                        <span>ઘરનું જ સરનામું વાપરો (Same as Home Address)</span>
                      </label>
                    </div>

                    {!formData.sameAddress && (
                      <div>
                        <textarea
                          rows="2"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          placeholder="આપનું વ્યક્તિગત વર્તમાન સરનામું..."
                          className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                        ></textarea>
                      </div>
                    )}
                  </div>
                </div>

                {/* SECTION 3: લૉગિન સુરક્ષા વિગત (User ID & Password) */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 pb-2 border-b border-gold-200 text-navy-950">
                    <Lock className="w-5 h-5 text-gold-600" />
                    <div>
                      <h3 className="text-base font-extrabold">૩. પ્રવેશ અને સુરક્ષા વિગત (Login Credentials)</h3>
                      <p className="text-[11px] text-slate-500">
                        આપનું ઈમેલ આઈડી આપનું મુખ્ય યુઝર આઈડી રહેશે. (No Samaj ID required).
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        ઈમેલ આઈડી (User ID) *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@gmail.com"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-gold-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        મોબાઇલ નંબર *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98250 12345"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        પાસવર્ડ (Password) *
                      </label>
                      <input
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="ઓછામાં ઓછા ૬ અક્ષર"
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-extrabold text-sm transition shadow-elevated flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
                    <span>{loading ? t('loading') : 'સભ્યપદ અને પરિવાર નોંધણી સબમિટ કરો'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="text-center pt-6 border-t border-slate-100 text-xs text-slate-500">
            પહેલેથી જ નોંધણી ધરાવો છો?{' '}
            <Link to="/login" className="font-bold text-navy-900 hover:text-gold-600 underline">
              {t('login')} (પ્રવેશ કરો)
            </Link>
          </div>
        </div>
      </div>
      );
}
