import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  PhoneCall,
  HeartHandshake,
  ShieldCheck,
  Building2,
  Users,
  GraduationCap,
  Calendar,
  Newspaper,
  Images,
  Layers,
  Settings,
  Mail,
  Home,
  Briefcase,
  LogIn,
  UserPlus,
  Megaphone,
  LayoutDashboard,
  Shield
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

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 min-h-[44px] px-2.5 xl:px-3 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${isActive
      ? 'bg-primary text-on-primary'
      : 'text-on-surface hover:bg-sand-tint hover:text-primary'
    }`;

  return (
    <>
      {/* GLOBAL TOP STRIP */}
      <div className="bg-primary text-on-primary border-b border-outline/30">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0 flex-1">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-secondary text-on-secondary border border-outline/40 shrink-0">
              <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-label-sm">{t('urgentNotice')}</span>
            </span>
            <p className="font-label text-label-sm sm:text-label-md text-on-primary truncate">
              {isGujarati
                ? 'વાર્ષિક સ્નેહ મિલન અને તેજસ્વી વિદ્યાર્થી સન્માન સમારોહ — સર્વ જ્ઞાતિજનોને હાર્દિક આમંત્રણ!'
                : 'Annual Snehmilan & Education Scholarship Applications open — Warm welcome to all families!'}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-gutter-lg shrink-0">
            <a
              href="tel:+919825012345"
              className="inline-flex items-center gap-gutter-xs text-on-primary hover:text-sand transition-colors duration-state-change"
            >
              <PhoneCall className="w-4 h-4 text-sand" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums">
                {isGujarati ? '૨૪x૭ હેલ્પલાઇન: +91 98250 12345' : '24x7 Helpline: +91 98250 12345'}
              </span>
            </a>

            <Link
              to="/admin/login"
              className="inline-flex items-center gap-gutter-xs text-sand hover:text-on-primary transition-colors duration-state-change"
              title="Administrator Portal"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-md">
                {isGujarati ? 'સંચાલક પ્રવેશ' : 'Admin Portal'}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* GLOBAL HEADER & NAVIGATION */}
        <header className="sticky top-0 z-40 w-full liquid-glass border-b border-outline">
          <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-sm sm:gap-gutter-lg">
            {/* Brand: Om Emblem + Trust Name + Tagline */}
            <Link to="/" className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0 group">
              <div
                className="w-11 h-11 sm:w-14 sm:h-14 rounded bg-primary text-sand flex items-center justify-center border border-outline shrink-0"
                aria-hidden="true"
              >
                <span className="font-headline text-2xl sm:text-3xl font-bold leading-none">ॐ</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md sm:text-title-lg text-primary leading-tight line-clamp-2 sm:line-clamp-1 group-hover:text-secondary transition-colors duration-state-change">
                  {isGujarati
                    ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત'
                    : 'Zalavadi Sai Suthar Charitable Trust Surat'}
                </span>
                <span className="font-label text-label-sm sm:text-label-md text-secondary truncate">
                  {isGujarati ? 'સંગઠન • શિક્ષણ • સેવા' : 'Unity • Education • Service'}
                </span>
              </div>
            </Link>

            {/* Right Auth & Settings Controls */}
            <div className="flex items-center gap-gutter-sm shrink-0">
              {isAuthenticated ? (
                <div className="relative user-dropdown-container">
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(!userDropdownOpen);
                      setSettingsDropdownOpen(false);
                      setActiveNavDropdown(null);
                    }}
                    className="inline-flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm sm:px-gutter-md py-gutter-xs rounded bg-sand-tint text-primary border border-outline hover:border-primary transition-colors duration-state-change"
                  >
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                      {user?.memberProfile?.fullNameEnglish?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                    </span>
                    <span className="hidden md:inline font-label text-label-md max-w-[140px] truncate">
                      {user?.memberProfile?.fullNameGujarati || user?.email?.split('@')[0]}
                    </span>
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 top-14 w-64 bg-surface border border-outline rounded p-gutter-sm z-50">
                      <div className="px-gutter-sm py-gutter-sm border-b border-outline-subtle mb-gutter-xs">
                        <p className="font-label text-label-sm text-on-surface-muted">{t('login')}</p>
                        <p className="font-title text-title-md text-primary truncate">
                          {user?.memberProfile?.fullNameEnglish || user?.email}
                        </p>
                        <span className="inline-block mt-1 px-2.5 py-0.5 font-label text-label-sm rounded-full bg-sand-tint text-primary border border-outline capitalize">
                          {t(user?.role)}
                        </span>
                      </div>

                      <Link
                        to={isAdmin ? '/admin' : '/dashboard'}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors duration-state-change"
                      >
                        {isAdmin ? (
                          <Shield className="w-5 h-5 text-secondary shrink-0" />
                        ) : (
                          <LayoutDashboard className="w-5 h-5 text-secondary shrink-0" />
                        )}
                        <span>{isAdmin ? t('adminDashboard') : t('memberDashboard')}</span>
                      </Link>

                      {!isAdmin && (
                        <Link
                          to="/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors duration-state-change"
                        >
                          <User className="w-5 h-5 text-secondary shrink-0" />
                          <span>{isGujarati ? 'મારું પ્રોફાઇલ & ID' : 'My Profile & ID'}</span>
                        </Link>
                      )}

                      <div className="border-t border-outline-subtle my-gutter-xs" />

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-error-container text-error font-label text-label-md transition-colors duration-state-change text-left"
                      >
                        <LogOut className="w-5 h-5 shrink-0" />
                        <span>{t('logout')}</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-gutter-sm">
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md lg:px-gutter-lg rounded bg-surface text-secondary border border-secondary hover:bg-sand-tint transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    <span>{isGujarati ? 'પ્રવેશ' : 'Sign In'}</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md lg:px-gutter-lg rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap"
                  >
                    <UserPlus className="w-4 h-4" aria-hidden="true" />
                    <span>{isGujarati ? 'નોંધણી' : 'Sign Up'}</span>
                  </Link>
                </div>
              )}

              {/* Settings Button (Beside Sign In / Sign Up) */}
              <div className="relative settings-dropdown-container">
                <button
                  type="button"
                  onClick={() => {
                    setSettingsDropdownOpen(!settingsDropdownOpen);
                    setUserDropdownOpen(false);
                    setActiveNavDropdown(null);
                  }}
                  className={`inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-sm sm:px-gutter-md rounded border transition-colors duration-state-change ${settingsDropdownOpen
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-on-surface border-outline hover:bg-sand-tint'
                    }`}
                  aria-label="Settings"
                >
                  <Settings className={`w-5 h-5 ${settingsDropdownOpen ? 'text-sand' : 'text-primary'}`} />
                  <span className="hidden md:inline font-label text-label-md">
                    {isGujarati ? 'સેટિંગ્સ' : 'Settings'}
                  </span>
                </button>

                {settingsDropdownOpen && (
                    <div className="absolute right-0 top-14 w-72 liquid-glass rounded p-gutter-md z-50 flex flex-col gap-gutter-xs animate-modal-in">
                      {/* Language Toggle inside Settings */}
                      <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-subtle mb-gutter-xs">
                        <span className="font-label text-label-md text-on-surface-muted">
                          Language • ભાષા
                        </span>
                        <div className="inline-flex rounded border border-outline overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setLanguage('en')}
                            className={`px-3 py-1 font-label text-label-sm transition-colors ${language === 'en'
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface text-on-surface hover:bg-sand-tint'
                              }`}
                          >
                            EN
                          </button>
                          <button
                            type="button"
                            onClick={() => setLanguage('gu')}
                            className={`px-3 py-1 font-label text-label-sm transition-colors ${language === 'gu'
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface text-on-surface hover:bg-sand-tint'
                              }`}
                          >
                            ગુજરાતી
                          </button>
                        </div>
                      </div>

                      <Link
                        to="/login?type=admin"
                        onClick={() => setSettingsDropdownOpen(false)}
                        className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors duration-state-change"
                      >
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                        <span>{isGujarati ? 'સંચાલક પ્રવેશ (Admin)' : 'Admin Login'}</span>
                      </Link>

                      <Link
                        to="/contact"
                        onClick={() => setSettingsDropdownOpen(false)}
                        className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors duration-state-change"
                      >
                        <Mail className="w-5 h-5 text-secondary shrink-0" />
                        <span>{isGujarati ? 'સંપર્ક (Contact Us)' : 'Contact Us'}</span>
                      </Link>

                      <a
                        href="tel:+919825012345"
                        onClick={() => setSettingsDropdownOpen(false)}
                        className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors duration-state-change"
                      >
                        <PhoneCall className="w-5 h-5 text-secondary shrink-0" />
                        <span>{isGujarati ? '૨૪x૭ હેલ્પલાઇન' : '24x7 Helpline'}</span>
                      </a>
                    </div>
              )}
                  </div>

            {/* Mobile Hamburger Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden inline-flex items-center justify-center min-h-[48px] min-w-[48px] rounded border border-outline bg-surface text-primary hover:bg-sand-tint transition-colors duration-state-change"
                  aria-label="Toggle Menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* PRIMARY NAVIGATION MENU (Desktop) */}
            <nav aria-label="Primary Navigation" className="hidden lg:block bg-surface-container border-t border-outline-subtle">
              <div className="max-w-[1280px] mx-auto px-gutter-xl flex items-center justify-between gap-gutter-sm py-1.5">
                <div className="flex items-center gap-0.5 xl:gap-1">
                  <NavLink to="/" end className={navLinkClass}>
                    <Home className="w-4 h-4 hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('home')}</span>
                  </NavLink>

                  {/* About Dropdown */}
                  <div
                    className="relative nav-dropdown-container"
                    onMouseEnter={() => handleNavMouseEnter('about')}
                    onMouseLeave={handleNavMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavToggle('about')}
                      className={`inline-flex items-center gap-1 min-h-[44px] px-2.5 xl:px-3 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${activeNavDropdown === 'about'
                          ? 'bg-sand-tint text-primary'
                          : 'text-on-surface hover:bg-sand-tint hover:text-primary'
                        }`}
                    >
                      <span>{t('about')}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${activeNavDropdown === 'about' ? 'rotate-180 text-primary' : ''
                          }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 top-full pt-1 w-56 z-50 transition-all duration-150 ${activeNavDropdown === 'about'
                          ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                          : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                        }`}
                    >
                      <div className="bg-surface border border-outline rounded p-gutter-xs flex flex-col gap-0.5">
                        <Link
                          to="/about"
                          onClick={() => setActiveNavDropdown(null)}
                          className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                        >
                          <Building2 className="w-4 h-4 text-secondary shrink-0" />
                          <span>{t('history')}</span>
                        </Link>
                        <Link
                          to="/committee"
                          onClick={() => setActiveNavDropdown(null)}
                          className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                          <span>{t('committee')}</span>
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
                      type="button"
                      onClick={() => handleNavToggle('directory')}
                      className={`inline-flex items-center gap-1 min-h-[44px] px-2.5 xl:px-3 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${activeNavDropdown === 'directory'
                          ? 'bg-sand-tint text-primary'
                          : 'text-on-surface hover:bg-sand-tint hover:text-primary'
                        }`}
                    >
                      <Users className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                      <span>{t('directory')}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${activeNavDropdown === 'directory' ? 'rotate-180 text-primary' : ''
                          }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 top-full pt-1 w-56 z-50 transition-all duration-150 ${activeNavDropdown === 'directory'
                          ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                          : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                        }`}
                    >
                      <div className="bg-surface border border-outline rounded p-gutter-xs flex flex-col gap-0.5">
                        <Link
                          to="/members"
                          onClick={() => setActiveNavDropdown(null)}
                          className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                        >
                          <Users className="w-4 h-4 text-secondary shrink-0" />
                          <span>{t('members')}</span>
                        </Link>
                        <Link
                          to="/families"
                          onClick={() => setActiveNavDropdown(null)}
                          className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                        >
                          <Layers className="w-4 h-4 text-secondary shrink-0" />
                          <span>{t('families')}</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <NavLink to="/education" className={navLinkClass}>
                    <GraduationCap className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('education')}</span>
                  </NavLink>

                  <NavLink to="/business" className={navLinkClass}>
                    <Briefcase className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('business')}</span>
                  </NavLink>

                  <NavLink to="/events" className={navLinkClass}>
                    <Calendar className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('events')}</span>
                  </NavLink>

                  <NavLink to="/news" className={navLinkClass}>
                    <Newspaper className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('news')}</span>
                  </NavLink>

                  <NavLink to="/gallery" className={navLinkClass}>
                    <Images className="w-4 h-4 text-secondary hidden xl:inline-block shrink-0" aria-hidden="true" />
                    <span>{t('gallery')}</span>
                  </NavLink>

                  <NavLink to="/donations" className={navLinkClass}>
                    <span>{t('donations')}</span>
                  </NavLink>

                  <NavLink to="/contact" className={navLinkClass}>
                    <span>{t('contact')}</span>
                  </NavLink>
                </div>

                {/* Donate Now CTA */}
                <Link
                  to="/donations"
                  className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md xl:px-gutter-lg rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-state-change font-label text-label-md whitespace-nowrap shrink-0"
                >
                  <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                  <span>{t('donateNow')}</span>
                </Link>
              </div>
            </nav>

            {/* Mobile Navigation Drawer */}
            {mobileMenuOpen && (
              <div className="lg:hidden bg-surface border-t border-outline px-gutter-md pt-gutter-sm pb-gutter-lg space-y-1 max-h-[calc(100vh-110px)] overflow-y-auto">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-gutter-sm min-h-[48px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-lg"
                >
                  <Home className="w-5 h-5 text-secondary" />
                  <span>{t('home')}</span>
                </Link>

                <div className="border-t border-outline-subtle my-gutter-xs pt-gutter-xs">
                  <p className="px-gutter-md py-1 font-label text-label-sm text-secondary uppercase tracking-wider">
                    {t('about')}
                  </p>
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-md"
                  >
                    {t('history')}
                  </Link>
                  <Link
                    to="/committee"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-md"
                  >
                    {t('committee')}
                  </Link>
                </div>

                <div className="border-t border-outline-subtle my-gutter-xs pt-gutter-xs">
                  <p className="px-gutter-md py-1 font-label text-label-sm text-secondary uppercase tracking-wider">
                    {t('directory')}
                  </p>
                  <Link
                    to="/members"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-md"
                  >
                    {t('members')}
                  </Link>
                  <Link
                    to="/families"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-md"
                  >
                    {t('families')}
                  </Link>
                </div>

                {[
                  { to: '/education', label: t('education') },
                  { to: '/business', label: t('business') },
                  { to: '/events', label: t('events') },
                  { to: '/news', label: t('news') },
                  { to: '/gallery', label: t('gallery') },
                  { to: '/donations', label: t('donations') },
                  { to: '/contact', label: t('contact') },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[44px] px-gutter-md rounded text-on-surface hover:bg-sand-tint font-label text-label-md"
                  >
                    {item.label}
                  </Link>
                ))}

                {isAuthenticated ? (
                  <div className="pt-gutter-md border-t border-outline-subtle">
                    <Link
                      to={isAdmin ? '/admin' : '/dashboard'}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center w-full min-h-[48px] rounded bg-primary text-on-primary font-label text-label-lg"
                    >
                      {isAdmin ? t('adminDashboard') : t('memberDashboard')}
                    </Link>
                  </div>
                ) : (
                  <div className="pt-gutter-md border-t border-outline-subtle space-y-gutter-sm">
                    <div className="grid grid-cols-2 gap-gutter-sm">
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center min-h-[48px] rounded bg-surface border border-secondary text-secondary font-label text-label-md"
                      >
                        {isGujarati ? 'પ્રવેશ (Sign In)' : 'Sign In'}
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center min-h-[48px] rounded bg-secondary text-on-secondary font-label text-label-md"
                      >
                        {isGujarati ? 'નોંધણી (Sign Up)' : 'Sign Up'}
                      </Link>
                    </div>

                    <Link
                      to="/login?type=admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-gutter-xs w-full min-h-[48px] rounded bg-sand-tint border border-outline text-primary font-label text-label-md"
                    >
                      <ShieldCheck className="w-4 h-4 text-secondary" />
                      <span>{isGujarati ? 'સંચાલક પ્રવેશ (Admin Login)' : 'Admin Login'}</span>
                    </Link>
                  </div>
                )}
              </div>
            )}
        </header>

        <GlobalSearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
        />
      </>
      );
}
