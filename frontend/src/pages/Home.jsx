import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Home as HomeIcon,
  Calendar,
  Briefcase,
  Heart,
  GraduationCap,
  Sparkles,
  ArrowRight,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  Search,
  ExternalLink,
  Award,
  AlertTriangle,
  Flame
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import GlobalSearchModal from '../components/GlobalSearchModal';

export default function Home() {
  const { t, isGujarati } = useLanguage();
  const [stats, setStats] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [featuredPhotos, setFeaturedPhotos] = useState([]);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [homeSearchTerm, setHomeSearchTerm] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchModalOpen(true);
  };

  useEffect(() => {
    // Fetch public home stats
    api.get('/stats/public')
      .then(res => res.success && setStats(res.stats))
      .catch(console.error);

    // Fetch upcoming events
    api.get('/events', { status: 'upcoming' })
      .then(res => res.success && setUpcomingEvents(res.events.slice(0, 3)))
      .catch(console.error);

    // Fetch latest news
    api.get('/news')
      .then(res => res.success && setLatestNews(res.news.slice(0, 4)))
      .catch(console.error);

    // Fetch featured gallery
    api.get('/gallery', { featured: 'true' })
      .then(res => res.success && setFeaturedPhotos(res.photos.slice(0, 4)))
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Seamless Top Header Block: Search Bar + Hero Section (Zero white gap) */}
      <div className="!mt-0">
        {/* Centered Main Page Search Bar - Directly below menu bar */}
        <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 border-b border-navy-800/80 py-5 px-4 shadow-md">
          <div className="max-w-3xl mx-auto space-y-3">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center bg-white rounded-2xl shadow-elevated border-2 border-gold-400 overflow-hidden p-1.5 focus-within:ring-4 focus-within:ring-gold-400/30 transition-all"
            >
              <div className="pl-3.5 pr-2 text-gold-600">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={homeSearchTerm}
                onChange={(e) => setHomeSearchTerm(e.target.value)}
                placeholder={isGujarati ? "સભ્ય, પરિવાર, ગામ, વ્યવસાય કે સમાચાર શોધો..." : "Search members, families, village, business..."}
                className="w-full py-2 sm:py-2.5 px-2 text-slate-800 text-xs sm:text-base placeholder-slate-400 focus:outline-none bg-transparent min-w-0"
              />
              <button
                type="submit"
                className="px-3.5 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-bold text-xs sm:text-sm rounded-xl transition shadow-sm flex items-center gap-1.5 shrink-0"
              >
                <span>{isGujarati ? 'શોધો' : 'Search'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Categories Pills below the search input */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-400 font-medium text-[11px] hidden sm:inline">
                {isGujarati ? 'ઝડપી શોધ:' : 'Quick Search:'}
              </span>
              <Link
                to="/members"
                className="px-3 py-1 rounded-lg bg-navy-900/90 hover:bg-gold-500 hover:text-navy-950 border border-navy-700 text-slate-300 text-xs transition font-medium flex items-center gap-1"
              >
                <Users className="w-3.5 h-3.5 text-gold-400" />
                <span>{isGujarati ? 'સભ્યો' : 'Members'}</span>
              </Link>
              <Link
                to="/families"
                className="px-3 py-1 rounded-lg bg-navy-900/90 hover:bg-gold-500 hover:text-navy-950 border border-navy-700 text-slate-300 text-xs transition font-medium flex items-center gap-1"
              >
                <HomeIcon className="w-3.5 h-3.5 text-gold-400" />
                <span>{isGujarati ? 'પરિવારો' : 'Families'}</span>
              </Link>
              <Link
                to="/business"
                className="px-3 py-1 rounded-lg bg-navy-900/90 hover:bg-gold-500 hover:text-navy-950 border border-navy-700 text-slate-300 text-xs transition font-medium flex items-center gap-1"
              >
                <Briefcase className="w-3.5 h-3.5 text-gold-400" />
                <span>{isGujarati ? 'વેપાર' : 'Business'}</span>
              </Link>
              <Link
                to="/events"
                className="px-3 py-1 rounded-lg bg-navy-900/90 hover:bg-gold-500 hover:text-navy-950 border border-navy-700 text-slate-300 text-xs transition font-medium flex items-center gap-1"
              >
                <Calendar className="w-3.5 h-3.5 text-gold-400" />
                <span>{isGujarati ? 'કાર્યક્રમો' : 'Events'}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 1. Hero Section with Gujarati Slogan & Cultural Temple Backdrop */}
        <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white py-10 sm:py-16 lg:py-24 border-b-4 border-gold-500">
        {/* Cultural Background Graphic Elements */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        {/* Subtle Decorative Gujarati Mandir / Rangoli Motifs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-gold-600/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] sm:text-sm font-semibold tracking-wide max-w-full">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400 shrink-0" />
                <span className="truncate">{isGujarati ? 'સંગઠન એ જ શક્તિ • ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત' : 'Unity is Strength • Zalavadi Sai Suthar Charitable Trust Surat'}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                {isGujarati ? (
                  <>
                    શિક્ષણ, સંસ્કાર અને <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500">સમૃદ્ધિનું સંગમ</span>
                  </>
                ) : (
                  <>
                    Uniting Hearts, Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500">Communities</span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {isGujarati
                  ? 'ઝાલાવાડ તથા સમગ્ર વિશ્વમાં વસતા ઝાલાવાડી સાઈ સુથાર જ્ઞાતિ પરિવારોનું એકીકૃત સત્તાવાર ડિજિટલ પોર્ટલ. સભ્ય નોંધણી, પારિવારિક વૃક્ષ, વિદ્યાર્થી કારકિર્દી સહાય, વ્યવસાય નેટવર્કિંગ અને સામાજિક કલ્યાણ પ્રવૃત્તિઓ.'
                  : 'A premier digital gateway connecting Zalavadi Sai Suthar families worldwide. Facilitating verified member directories, family trees, student scholarships, and community welfare programs.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <Link
                  to="/members"
                  className="w-full sm:w-auto justify-center px-6 py-3 sm:py-3.5 rounded-xl font-bold text-navy-950 bg-gradient-to-r from-gold-400 via-amber-400 to-gold-500 hover:from-gold-300 hover:to-amber-300 shadow-elevated transition-all flex items-center gap-2 text-sm sm:text-base"
                >
                  <Users className="w-5 h-5" />
                  <span>{t('members')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/register"
                  className="w-full sm:w-auto justify-center px-6 py-3 sm:py-3.5 rounded-xl font-bold text-white bg-navy-800/80 hover:bg-navy-800 border border-navy-700 transition flex items-center gap-2 text-sm sm:text-base"
                >
                  <span>{t('register')}</span>
                </Link>

                <Link
                  to="/donations"
                  className="px-5 py-2.5 sm:py-3.5 rounded-xl font-semibold text-gold-300 hover:text-white transition flex items-center gap-1.5 text-sm sm:text-base"
                >
                  <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                  <span>{t('donateNow')}</span>
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>{isGujarati ? 'સરકારી રજિસ્ટર્ડ ટ્રસ્ટ' : 'Govt Registered Trust'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-gold-400" />
                  <span>{isGujarati ? '૮૦-જી કરમુક્તિ માન્ય' : '80G Tax Exempted'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gold-400" />
                  <span>{isGujarati ? 'સંપૂર્ણ વેરિફાઇડ સભ્યો' : 'Verified Community'}</span>
                </div>
              </div>
            </div>

            {/* Right Feature Card: Community Bhavan Spotlight */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-1 bg-gradient-to-tr from-gold-500/40 via-amber-400/20 to-transparent shadow-elevated">
                <div className="relative rounded-[22px] overflow-hidden bg-navy-900 border border-navy-700/60 p-6 space-y-5">
                  <div className="relative h-56 rounded-xl overflow-hidden shadow-inner">
                    <img
                      src="/pictures/samaj-06.jpeg"
                      alt="ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત"
                      className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gold-500 text-navy-950">
                        {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર સમાજ ભવન સુરત' : 'Zalavadi Sai Suthar Samaj Bhavan Surat'}
                      </span>
                      <p className="text-sm font-bold mt-1">ગુજરાત</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-navy-950/60 border border-navy-800">
                      <p className="text-xs text-slate-400">{isGujarati ? 'કુલ નોંધાયેલા સભ્યો' : 'Registered Members'}</p>
                      <p className="text-lg font-bold text-gold-400">{stats ? stats.totalMembers : '...'}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-navy-950/60 border border-navy-800">
                      <p className="text-xs text-slate-400">{isGujarati ? 'સક્રિય પરિવારો' : 'Active Families'}</p>
                      <p className="text-lg font-bold text-gold-400">{stats ? stats.totalFamilies : '...'}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-gold-300">
                        {isGujarati ? 'નવું સભ્યપદ ફોર્મ ખુલ્લું છે' : 'New Membership Open'}
                      </p>
                      <p className="text-[11px] text-slate-400">ઓનલાઇન અરજી કરી વેરિફાઇડ સભ્ય બનો</p>
                    </div>
                    <Link
                      to="/register"
                      className="w-full sm:w-auto text-center px-3.5 py-1.5 rounded-lg bg-gold-500 text-navy-950 text-xs font-bold hover:bg-gold-400 transition shrink-0"
                    >
                      {t('register')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* 2. Live Real Statistics Banner (કુલ સભ્યો અને વાસ્તવિક આંકડા) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-20">
        <div className="bg-white rounded-2xl shadow-elevated border border-slate-200/80 p-4 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5 lg:gap-6 text-center lg:divide-x divide-slate-100">
            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-navy-50 text-navy-800 flex items-center justify-center mb-2">
                <Users className="w-5 h-5 text-navy-700" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950">
                {stats ? stats.totalMembers : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('totalMembers')}</div>
            </div>

            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-gold-50 text-gold-700 flex items-center justify-center mb-2">
                <HomeIcon className="w-5 h-5 text-gold-600" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950">
                {stats ? stats.totalFamilies : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('totalFamilies')}</div>
            </div>

            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950">
                {stats ? stats.villagesCount : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('connectedVillages')}</div>
            </div>

            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-blue-50 text-blue-700 flex items-center justify-center mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950">
                {stats ? stats.totalEvents : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('eventsOrganized')}</div>
            </div>

            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-purple-50 text-purple-700 flex items-center justify-center mb-2">
                <Briefcase className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950">
                {stats ? stats.totalBusinesses : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('businessesCount')}</div>
            </div>

            <div className="space-y-1 p-3 sm:p-2 lg:p-0 rounded-xl bg-slate-50/80 lg:bg-transparent">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              </div>
              <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-navy-950 break-words">
                {stats ? '₹ ' + Number(stats.totalDonationAmount || 0).toLocaleString('en-IN') : '...'}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">{t('totalDonations')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. President's Welcome Message & Samaj Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-white to-amber-50/50 rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center">
              <div className="relative inline-block">
                <img
                  src="/pictures/samaj-08.jpeg"
                  alt="President"
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover shadow-elevated border-4 border-gold-400 mx-auto"
                />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-navy-900 text-gold-400 text-xs font-bold px-3 py-1 rounded-full border border-gold-400 shadow-sm shrink-0 whitespace-nowrap">
                  {isGujarati ? 'શ્રી કાંતિભાઈ ડી. પટેલ' : 'Shri Kantibhai D. Patel'}
                </span>
              </div>
              <p className="mt-5 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                {isGujarati ? 'પ્રમુખશ્રી - કારોબારી સમિતિ' : 'President - Executive Committee'}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4 text-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold text-gold-600 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{t('presidentsMessage')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                {isGujarati
                  ? 'સમસ્ત જ્ઞાતિજનોને જય શ્રી કૃષ્ણ અને ભાવભર્યું સ્વાગત'
                  : 'Warm Greetings & Welcome to All Community Families'}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {isGujarati
                  ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરતના આ ડિજિટલ માધ્યમ દ્વારા આપણી જ્ઞાતિની પરંપરા, એકતા અને ભાવિ પેઢીના વિકાસનો સંકલ્પ સાકાર થઈ રહ્યો છે. દેશ-વિદેશમાં વસતા દરેક પરિવાર આપસમાં જોડાયેલા રહે, યુવા વર્ગને ઉચ્ચ શિક્ષણ અને રોજગારના ઉત્તમ અવસરો મળે, અને સમાજની પરંપરાઓનું જતન થાય એ જ અમારો સંકલ્પ છે.'
                  : 'Our Samaj Management Portal bridges our rich heritage with modern possibilities for the Zalavadi Sai Suthar community. We are dedicated to ensuring that every family stays closely connected, and our promising students and entrepreneurs achieve excellence.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600 transition"
                >
                  <span>{isGujarati ? 'સમાજનો ઇતિહાસ અને ધ્યેય વાંચો' : 'Read Society History & Mission'}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <span className="text-slate-300">|</span>
                <Link
                  to="/committee"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-gold-600 transition"
                >
                  <span>{isGujarati ? 'કારોબારી સમિતિ સભ્યો' : 'Executive Committee'}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quick Navigation Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-950">{t('quickLinks')}</h2>
            <p className="text-xs text-slate-500">{isGujarati ? 'સમાજ પોર્ટલના મુખ્ય વિભાગો' : 'Key Portal Services'}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Link
            to="/members"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-navy-50 text-navy-800 group-hover:bg-navy-900 group-hover:text-gold-400 flex items-center justify-center transition-colors mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('members')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'સભ્યોની શોધ' : 'Find Members'}</p>
          </Link>

          <Link
            to="/families"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-50 text-gold-700 group-hover:bg-gold-500 group-hover:text-navy-950 flex items-center justify-center transition-colors mb-3">
              <HomeIcon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('families')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'પરિવાર વૃક્ષ' : 'Family Tree'}</p>
          </Link>

          <Link
            to="/education"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('education')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'સ્કોલરશિપ & તેજસ્વી' : 'Scholarships'}</p>
          </Link>

          <Link
            to="/business"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('business')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'વેપાર ડિરેક્ટરી' : 'Yellow Pages'}</p>
          </Link>

          <Link
            to="/events"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white flex items-center justify-center transition-colors mb-3">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('events')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'આગામી મેળાવડા' : 'Community Events'}</p>
          </Link>

          <Link
            to="/donations"
            className="p-5 rounded-2xl bg-white border border-slate-200/80 hover-lift text-center group"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-50 text-purple-700 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-navy-950 group-hover:text-gold-600 transition-colors">
              {t('donations')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">{isGujarati ? 'સેવા ફંડ & રસીદ' : 'Support Samaj'}</p>
          </Link>
        </div>
      </section>

      {/* 5. Upcoming Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-950">{t('upcomingEvents')}</h2>
            <p className="text-xs text-slate-500">{isGujarati ? 'સમાજના ભવ્ય કાર્યક્રમો અને મહોત્સવો' : 'Mark your calendars for community events'}</p>
          </div>
          <Link
            to="/events"
            className="text-xs sm:text-sm font-bold text-gold-600 hover:text-gold-700 transition flex items-center gap-1"
          >
            <span>{t('viewAll')}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map(event => (
            <div
              key={event._id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-card hover-lift flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.bannerImage}
                  alt={event.titleGujarati}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-navy-950/80 text-gold-400 border border-gold-400/40 uppercase">
                  {event.category}
                </span>
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-navy-950 shadow-sm flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold-600" />
                  <span>{event.date}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-navy-950 leading-snug line-clamp-2">
                    {isGujarati ? event.titleGujarati : event.titleEnglish}
                  </h3>
                  <div className="flex items-start gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{event.venue}, {event.city}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/events`}
                    className="w-full py-2 px-4 rounded-xl text-center font-bold text-xs bg-navy-950 text-gold-400 hover:bg-navy-900 transition"
                  >
                    {t('registerNow')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Latest News & Announcements + Besnu Notices */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-950">{t('latestNews')}</h2>
            <p className="text-xs text-slate-500">{isGujarati ? 'સમાચાર, પરિપત્રો અને શોક સંદેશ' : 'Announcements, circulars, and notices'}</p>
          </div>
          <Link
            to="/news"
            className="text-xs sm:text-sm font-bold text-gold-600 hover:text-gold-700 transition flex items-center gap-1"
          >
            <span>{t('viewAll')}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestNews.map(item => (
            <div
              key={item._id}
              className={`bg-white rounded-2xl border p-5 shadow-card hover-lift flex flex-col justify-between space-y-4 ${
                item.category === 'besnu' ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                      item.category === 'besnu'
                        ? 'bg-amber-100 text-amber-800'
                        : item.category === 'notice'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {item.category === 'besnu' ? 'શ્રદ્ધાંજલિ / સાદડી' : item.category}
                  </span>
                  <span className="text-slate-400 text-[11px]">{item.publishDate}</span>
                </div>

                <h3 className="font-bold text-sm text-navy-950 leading-snug line-clamp-2">
                  {isGujarati ? item.titleGujarati : item.titleEnglish}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                  {isGujarati ? item.contentGujarati : item.contentEnglish}
                </p>
              </div>

              <Link
                to={`/news`}
                className="pt-2 text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1"
              >
                <span>{t('readMore')}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Photo Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-950">{t('photoSpotlight')}</h2>
            <p className="text-xs text-slate-500">{isGujarati ? 'સમાજના મહોત્સવો અને કાર્યક્રમોની સ્મૃતિઓ' : 'Glimpses of community celebrations'}</p>
          </div>
          <Link
            to="/gallery"
            className="text-xs sm:text-sm font-bold text-gold-600 hover:text-gold-700 transition flex items-center gap-1"
          >
            <span>{t('viewAll')}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {featuredPhotos.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500 shadow-soft">
            {isGujarati
              ? 'હજુ સુધી કોઈ ફોટો કે વિડિયો ઉમેરેલ નથી. એડમિન / સુપર એડમિન દ્વારા અપલોડ કરવામાં આવશે.'
              : 'No photos or videos added yet. Admin / Super Admin will upload soon.'}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredPhotos.map(photo => {
              const isVideo =
                photo.mediaType === 'video' ||
                /\.(mp4|webm|mov|avi|mkv|m4v)(\?|$)/i.test(photo.imageUrl || '');
              return (
                <Link
                  key={photo._id}
                  to="/gallery"
                  className="group relative rounded-2xl overflow-hidden aspect-square shadow-soft border border-slate-200 bg-navy-950"
                >
                  {isVideo ? (
                    <video
                      src={photo.imageUrl}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={photo.imageUrl}
                      alt={photo.titleGujarati}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                    />
                  )}
                  {isVideo && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-navy-950/80 text-gold-400 text-[10px] font-bold border border-gold-400/40">
                      ▶ VIDEO
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                    <span className="text-[11px] font-bold text-gold-400">
                      {photo.albumName || (isGujarati ? 'વાર્ષિક મહોત્સવ' : 'Annual Fest')}
                    </span>
                    <p className="text-xs font-semibold mt-0.5 line-clamp-1">
                      {isGujarati ? photo.titleGujarati : (photo.titleEnglish || photo.titleGujarati)}
                    </p>
                    {photo.caption && (
                      <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">{photo.caption}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* 8. Donation Callout & Transparency */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white p-8 sm:p-12 border-2 border-gold-500/50 shadow-elevated relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold">
                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                <span>{isGujarati ? 'સમાજ સેવા અને દાન ફંડ' : 'Community Seva & Welfare'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {isGujarati
                  ? 'સમાજ વાડી ફેઝ-૨ નિર્માણ અને વિદ્યાર્થી શિક્ષણ સહાય'
                  : 'Support Samaj Vadi Phase-2 & Student Scholarships'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {isGujarati
                  ? 'આપના ઉદાર દાનથી સમાજ ભવનના વિસ્તરણ, વિદ્યાર્થી લાયબ્રેરી અને તબીબી સહાય ફંડને નવી ઊંચાઈ મળશે. દાનની તમામ વિગતો પારદર્શક રાખવામાં આવે છે.'
                  : 'Your generous contribution directly fuels youth education, medical assistance, and modern infrastructure for future generations.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                to="/donations"
                className="py-3.5 px-6 rounded-xl text-center font-bold text-navy-950 bg-gradient-to-r from-gold-400 to-amber-300 hover:from-gold-300 hover:to-amber-200 transition shadow-md flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 text-red-600 fill-red-600" />
                <span>{t('donateNow')}</span>
              </Link>
              <Link
                to="/donations"
                className="py-3 px-6 rounded-xl text-center font-semibold text-xs text-slate-300 hover:text-white bg-navy-800/80 border border-navy-700 transition"
              >
                {isGujarati ? 'મુખ્ય દાતાઓની યાદી જુઓ' : 'View Donors Honor Roll'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Global Community Search Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        initialQuery={homeSearchTerm}
      />
    </div>
  );
}
