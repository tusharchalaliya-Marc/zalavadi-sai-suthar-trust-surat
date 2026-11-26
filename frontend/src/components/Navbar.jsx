import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Globe,
  User,
  LogOut,
  ChevronDown,
  Phone,
  Heart,
  ShieldCheck,
  Building2,
  Users,
  GraduationCap,
  Calendar,
  Newspaper,
  Image,
  Layers,
  Sparkles,
  Settings,
  HelpCircle,
  Lock,
  Mail
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import GlobalSearchModal from './GlobalSearchModal';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const [activeNavDropdown, setActiveNavDropdown] = useState(null); // 'about' | 'directory' | null
  const navTimeoutRef = useRef(null);

  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { language, setLanguage, t, isGujarati } = useLanguage();
  const navigate = useNavigate();

  const handleNavMouseEnter = (menu) => {
    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
      navTimeoutRef.current = null;
    }
    setActiveNavDropdown(menu);
    setUserDropdownOpen(false);
    setSettingsDropdownOpen(false);
  };

  const handleNavMouseLeave = () => {
    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
    }
    navTimeoutRef.current = setTimeout(() => {
      setActiveNavDropdown(null);
    }, 120);
  };

  const handleNavToggle = (menu) => {
    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
      navTimeoutRef.current = null;
    }
    setActiveNavDropdown((prev) => (prev === menu ? null : menu));
    setUserDropdownOpen(false);
    setSettingsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.nav-dropdown-container')) {
        setActiveNavDropdown(null);
      }
      if (!e.target.closest('.settings-dropdown-container')) {
        setSettingsDropdownOpen(false);
      }
      if (!e.target.closest('.user-dropdown-container')) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'gu' ? 'en' : 'gu');
  };

  const navLinkClass = ({ isActive }) =>
    `px-2 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-sm font-medium rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap ${isActive
      ? 'text-gold-600 bg-navy-900/60 font-semibold shadow-inner'
      : 'text-slate-200 hover:text-gold-400 hover:bg-navy-800/50'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full shadow-elevated bg-navy-950 border-b border-navy-800/80">
        {/* Cultural Top Saffron Strip with Announcements & Emergency Helpline */}
        <div className="bg-gradient-to-r from-gold-600 via-amber-500 to-gold-600 text-navy-950 px-4 py-1.5 text-xs font-semibold shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-hidden truncate min-w-0">
              <span className="bg-navy-950 text-gold-400 px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shrink-0">
                {t('urgentNotice')}
              </span>
              <span className="truncate text-[11px] sm:text-xs">
                {isGujarati
                  ? 'વાર્ષિક સ્નેહ મિલન અને તેજસ્વી વિદ્યાર્થી સન્માન સમારોહ આગામી રવિવારે - સર્વ જ્ઞાતિજનોને હાર્દિક આમંત્રણ!'
                  : 'Annual Gathering & Merit Student Felicitation Ceremony this Sunday - Warm welcome to all members!'}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-3 shrink-0 text-navy-950">
              <a href="tel:+919825012345" className="flex items-center gap-1 hover:underline">
                <Phone className="w-3.5 h-3.5" />
                <span>{isGujarati ? '+91 98250 12345 (૨૪x૭ હેલ્પલાઇન)' : '+91 98250 12345 (24x7 Helpline)'}</span>
              </a>

              {/* Direct Admin Portal Gateway */}
              <Link
                to="/admin/login"
                className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-navy-950 text-gold-300 hover:text-white transition text-xs font-semibold shadow-xs"
                title="Administrator Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>{isGujarati ? 'સંચાલક પ્રવેશ (Admin)' : 'Admin Portal'}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header / Brand row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Samaj Name */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-gold-600 to-amber-400 flex items-center justify-center shadow-md border-2 border-gold-300 transform group-hover:scale-105 transition-transform duration-300 shrink-0">
              <span className="text-navy-950 text-lg sm:text-2xl font-black font-serif">ॐ</span>
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-lg lg:text-xl xl:text-2xl font-bold tracking-tight text-white group-hover:text-gold-400 transition-colors leading-snug line-clamp-2 sm:line-clamp-1">
                {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત' : 'Zalavadi Sai Suthar Charitable Trust Surat'}
              </div>
              <div className="text-[10px] sm:text-xs text-gold-400 font-medium tracking-wide flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span>{isGujarati ? 'સંગઠન • શિક્ષણ • સેવા' : 'Unity • Education • Service'}</span>
                <span className="text-slate-500 hidden sm:inline">•</span>
                <span className="text-slate-400 text-[10px] sm:text-[11px] hidden sm:inline">Reg: GUJ/SND/F-19421</span>
              </div>
            </div>
          </Link>

          {/* Right Action Icons: Auth Buttons & Settings */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* User Account / Login State */}
            {isAuthenticated ? (
              <div className="relative user-dropdown-container">
                <button
                  onClick={() => {
                    setUserDropdownOpen(!userDropdownOpen);
                    setSettingsDropdownOpen(false);
                    setActiveNavDropdown(null);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 border border-navy-700 text-slate-200 transition text-sm"
                >
                  <div className="w-7 h-7 rounded-full bg-gold-500 text-navy-950 font-bold flex items-center justify-center text-xs">
                    {user?.memberProfile?.fullNameEnglish?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden md:inline font-medium text-xs max-w-[120px] truncate">
                    {user?.memberProfile?.fullNameGujarati || user?.email?.split('@')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white text-slate-800 shadow-elevated border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-medium text-slate-500">{t('login')}</p>
                      <p className="text-sm font-bold text-navy-900 truncate">
                        {user?.memberProfile?.fullNameEnglish || user?.email}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-navy-100 text-navy-800 capitalize">
                        {t(user?.role)}
                      </span>
                    </div>

                    <Link
                      to={isAdmin ? '/admin' : '/dashboard'}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 font-medium transition"
                    >
                      <Layers className="w-4 h-4 text-gold-600" />
                      {isAdmin ? t('adminDashboard') : t('memberDashboard')}
                    </Link>

                    {!isAdmin && (
                      <Link
                        to="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 font-medium transition"
                      >
                        <User className="w-4 h-4 text-navy-600" />
                        {isGujarati ? 'મારું પ્રોફાઇલ & સભ્ય કાર્ડ' : 'My Profile & Card'}
                      </Link>
                    )}

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 border border-navy-700 transition shadow-sm whitespace-nowrap"
                  title="Sign In"
                >
                  {isGujarati ? 'પ્રવેશ (Sign In)' : 'Sign In'}
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-navy-950 bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 shadow-sm transition whitespace-nowrap"
                  title="Sign Up"
                >
                  {isGujarati ? 'નોંધણી (Sign Up)' : 'Sign Up'}
                </Link>
              </div>
            )}

            {/* Settings Dropdown (Beside Sign In / Sign Up) */}
            <div className="relative settings-dropdown-container">
              <button
                onClick={() => {
                  setSettingsDropdownOpen(!settingsDropdownOpen);
                  setUserDropdownOpen(false);
                  setActiveNavDropdown(null);
                }}
                className={`p-2 rounded-xl border transition text-sm flex items-center justify-center ${
                  settingsDropdownOpen
                    ? 'bg-gold-500 text-navy-950 border-gold-400 shadow-sm'
                    : 'bg-navy-900 text-slate-300 hover:text-white hover:bg-navy-850 border-navy-700'
                }`}
                title={isGujarati ? 'સેટિંગ્સ & વિકલ્પો' : 'Settings & Options'}
              >
                <Settings className="w-4 h-4" />
              </button>

              {settingsDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white text-slate-800 shadow-elevated border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-navy-950 uppercase tracking-wider">
                      {isGujarati ? 'સેટિંગ્સ & સેવાઓ' : 'Settings & Services'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત
                    </p>
                  </div>

                  {/* 1. Admin Login Option */}
                  <Link
                    to="/login?type=admin"
                    onClick={() => setSettingsDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-navy-50 transition border-b border-slate-50"
                  >
                    <div className="w-7 h-7 rounded-lg bg-navy-100 text-navy-950 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-gold-600" />
                    </div>
                    <div>
                      <p className="font-bold text-navy-950">
                        {isGujarati ? 'સંચાલક પ્રવેશ (Admin Login)' : 'Admin Login'}
                      </p>
                      <p className="text-[10px] text-slate-500 font-normal">ટ્રસ્ટી & કારોબારી સમિતિ અધિકૃત</p>
                    </div>
                  </Link>

                  {/* 2. Language Switch Option */}
                  <button
                    onClick={() => {
                      toggleLanguage();
                      setSettingsDropdownOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4 text-gold-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">
                          {isGujarati ? 'ભાષા (Language)' : 'Language'}
                        </p>
                        <p className="text-[10px] text-slate-500 font-normal">
                          {language === 'gu' ? 'હાલમાં: ગુજરાતી' : 'Current: English'}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gold-100 text-navy-950 border border-gold-300">
                      {language === 'gu' ? 'English' : 'ગુજરાતી'}
                    </span>
                  </button>

                  {/* 3. Sampark (Contact) Option */}
                  <Link
                    to="/contact"
                    onClick={() => setSettingsDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-gold-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">
                        {isGujarati ? 'સંપર્ક (Sampark)' : 'Contact Us'}
                      </p>
                      <p className="text-[10px] text-slate-500 font-normal">ટ્રસ્ટ કાર્યાલય સરનામું અને ઈમેલ</p>
                    </div>
                  </Link>

                  {/* 4. Support / Helpline Option */}
                  <a
                    href="tel:+919825012345"
                    onClick={() => setSettingsDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition border-t border-slate-50"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">
                        {isGujarati ? 'સહાય & હેલ્પલાઇન (Support)' : 'Support Helpline'}
                      </p>
                      <p className="text-[10px] text-emerald-700 font-normal">+91 98250 12345 (૨૪x૭)</p>
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-navy-900 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Main Desktop Navigation Bar */}
        <nav className="hidden lg:block bg-navy-900/90 border-t border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between min-h-[48px] py-1 gap-2">
              <div className="flex items-center space-x-0.5 xl:space-x-1">
                <NavLink to="/" end className={navLinkClass}>
                  {t('home')}
                </NavLink>

                {/* Society Info Dropdown */}
                <div
                  className="relative nav-dropdown-container"
                  onMouseEnter={() => handleNavMouseEnter('about')}
                  onMouseLeave={handleNavMouseLeave}
                >
                  <button
                    onClick={() => handleNavToggle('about')}
                    className={`px-2 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-sm font-medium rounded-lg flex items-center gap-1 transition whitespace-nowrap ${
                      activeNavDropdown === 'about'
                        ? 'text-gold-400 bg-navy-800/80 shadow-inner'
                        : 'text-slate-200 hover:text-gold-400 hover:bg-navy-800/50'
                    }`}
                  >
                    <span>{t('about')}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeNavDropdown === 'about' ? 'rotate-180 text-gold-400' : ''}`} />
                  </button>

                  <div
                    className={`absolute left-0 top-full pt-1.5 w-52 z-50 transition-all duration-200 ${
                      activeNavDropdown === 'about'
                        ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                        : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="rounded-xl bg-white shadow-elevated border border-slate-200 py-2">
                      <Link
                        to="/about"
                        onClick={() => setActiveNavDropdown(null)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 transition"
                      >
                        <Building2 className="w-4 h-4 text-gold-600" />
                        {t('history')}
                      </Link>
                      <Link
                        to="/committee"
                        onClick={() => setActiveNavDropdown(null)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 transition"
                      >
                        <ShieldCheck className="w-4 h-4 text-gold-600" />
                        {t('committee')}
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Directory Dropdown */}
                <div
                  className="relative nav-dropdown-container"
                  onMouseEnter={() => handleNavMouseEnter('directory')}
                  onMouseLeave={handleNavMouseLeave}
                >
                  <button
                    onClick={() => handleNavToggle('directory')}
                    className={`px-2 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-sm font-medium rounded-lg flex items-center gap-1 transition whitespace-nowrap ${
                      activeNavDropdown === 'directory'
                        ? 'text-gold-400 bg-navy-800/80 shadow-inner'
                        : 'text-slate-200 hover:text-gold-400 hover:bg-navy-800/50'
                    }`}
                  >
                    <span>{t('directory')}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeNavDropdown === 'directory' ? 'rotate-180 text-gold-400' : ''}`} />
                  </button>

                  <div
                    className={`absolute left-0 top-full pt-1.5 w-52 z-50 transition-all duration-200 ${
                      activeNavDropdown === 'directory'
                        ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                        : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="rounded-xl bg-white shadow-elevated border border-slate-200 py-2">
                      <Link
                        to="/members"
                        onClick={() => setActiveNavDropdown(null)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 transition"
                      >
                        <Users className="w-4 h-4 text-gold-600" />
                        {t('members')}
                      </Link>
                      <Link
                        to="/families"
                        onClick={() => setActiveNavDropdown(null)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-900 transition"
                      >
                        <Layers className="w-4 h-4 text-gold-600" />
                        {t('families')}
                      </Link>
                    </div>
                  </div>
                </div>

                <NavLink to="/education" className={navLinkClass}>
                  <GraduationCap className="w-4 h-4 text-gold-400 hidden xl:inline-block shrink-0" />
                  <span>{t('education')}</span>
                </NavLink>

                <NavLink to="/business" className={navLinkClass}>
                  <span>{t('business')}</span>
                </NavLink>

                <NavLink to="/events" className={navLinkClass}>
                  <Calendar className="w-4 h-4 hidden xl:inline-block shrink-0" />
                  <span>{t('events')}</span>
                </NavLink>

                <NavLink to="/news" className={navLinkClass}>
                  <Newspaper className="w-4 h-4 hidden xl:inline-block shrink-0" />
                  <span>{t('news')}</span>
                </NavLink>

                <NavLink to="/gallery" className={navLinkClass}>
                  <Image className="w-4 h-4 hidden xl:inline-block shrink-0" />
                  <span>{t('gallery')}</span>
                </NavLink>

                <NavLink to="/donations" className={navLinkClass}>
                  <Sparkles className="w-4 h-4 text-gold-400 hidden xl:inline-block shrink-0" />
                  <span>{t('donations')}</span>
                </NavLink>

                <NavLink to="/contact" className={navLinkClass}>
                  <span>{t('contact')}</span>
                </NavLink>
              </div>

              {/* Quick Call-to-action on desktop */}
              <Link
                to="/donations"
                className="flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 text-xs font-bold text-navy-950 bg-gradient-to-r from-gold-400 to-amber-300 rounded-lg hover:from-gold-300 hover:to-amber-200 transition shadow-sm whitespace-nowrap shrink-0"
              >
                <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                <span>{t('donateNow')}</span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-navy-950 border-t border-navy-800 px-4 pt-3 pb-6 space-y-2 max-h-[calc(100vh-110px)] overflow-y-auto animate-in slide-in-from-top-4 duration-200">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('home')}
            </Link>

            <div className="border-t border-navy-800/80 my-2 pt-2">
              <p className="px-3 text-xs font-semibold text-gold-400 uppercase tracking-wider">{t('about')}</p>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                {t('history')}
              </Link>
              <Link
                to="/committee"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                {t('committee')}
              </Link>
            </div>

            <div className="border-t border-navy-800/80 my-2 pt-2">
              <p className="px-3 text-xs font-semibold text-gold-400 uppercase tracking-wider">{t('directory')}</p>
              <Link
                to="/members"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                {t('members')}
              </Link>
              <Link
                to="/families"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                {t('families')}
              </Link>
            </div>

            <Link
              to="/education"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('education')}
            </Link>

            <Link
              to="/business"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('business')}
            </Link>

            <Link
              to="/events"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('events')}
            </Link>

            <Link
              to="/news"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('news')}
            </Link>

            <Link
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('gallery')}
            </Link>

            <Link
              to="/donations"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('donations')}
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-200 hover:bg-navy-900 font-medium"
            >
              {t('contact')}
            </Link>

            {isAuthenticated ? (
              <div className="pt-4 border-t border-navy-800">
                <Link
                  to={isAdmin ? '/admin' : '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-2.5 px-4 text-center rounded-xl bg-gold-500 text-navy-950 font-bold"
                >
                  {isAdmin ? t('adminDashboard') : t('memberDashboard')}
                </Link>
              </div>
            ) : (
              <div className="pt-4 border-t border-navy-800 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 text-center rounded-xl bg-navy-900 border border-navy-700 text-white font-bold text-xs"
                  >
                    {isGujarati ? 'પ્રવેશ (Sign In)' : 'Sign In'}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-3 text-center rounded-xl bg-gradient-to-r from-gold-500 to-amber-400 text-navy-950 font-bold text-xs shadow-sm"
                  >
                    {isGujarati ? 'નોંધણી (Sign Up)' : 'Sign Up'}
                  </Link>
                </div>

                <Link
                  to="/login?type=admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 text-center rounded-xl bg-navy-900 border border-gold-500/40 text-gold-400 font-bold text-xs"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                  <span>{isGujarati ? 'સંચાલક પ્રવેશ (Admin Login)' : 'Admin Login'}</span>
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
}
