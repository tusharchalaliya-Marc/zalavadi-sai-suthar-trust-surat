import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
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
  LayoutDashboard,
  Shield,
  Search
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
  const location = useLocation();
  const navContainerRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const getActiveNavKey = (pathname) => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/about') || pathname.startsWith('/committee')) return 'about';
    if (pathname.startsWith('/members') || pathname.startsWith('/families')) return 'directory';
    if (pathname.startsWith('/education')) return 'education';
    if (pathname.startsWith('/gallery')) return 'gallery';
    if (pathname.startsWith('/contact')) return 'contact';
    return null;
  };

  const activeNavKey = getActiveNavKey(location.pathname);

  useLayoutEffect(() => {
    const updatePill = () => {
      const el = activeNavKey ? tabRefs.current[activeNavKey] : null;
      if (el) {
        setPillStyle({
          left: el.offsetLeft,
          width: el.offsetWidth,
          opacity: 1,
        });
      } else {
        setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeNavKey, language]);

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

  const navLinkClass = (key) =>
    `relative z-10 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-label text-xs xl:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
      activeNavKey === key
        ? 'text-on-primary'
        : 'text-on-surface/85 hover:text-primary'
    }`;

  return (
    <>
      {/* FLOATING RAYCAST-STYLE LIQUID GLASS STICKY NAVBAR */}
      <header className="sticky top-3 z-40 w-full px-3 sm:px-6 mt-3 mb-2">
        <div className="max-w-[1280px] mx-auto liquid-glass rounded-2xl px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
          {/* Left: Official Trust Logo + Trust Name */}
          <Link to="/" className="flex items-center gap-2.5 min-w-0 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-white border border-outline/70 p-0.5 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
              <img
                src="/logo.jpg"
                alt="ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ લોગો"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-sm sm:text-base font-bold text-primary leading-tight truncate max-w-[165px] sm:max-w-[210px] xl:max-w-none group-hover:text-secondary transition-colors">
                {isGujarati ? 'ઝાલાવાડી સઈ સુથાર ટ્રસ્ટ' : 'Zalavadi Sai Suthar'}
              </span>
              <span className="hidden sm:block font-label text-[10px] text-secondary tracking-wide truncate">
                {isGujarati ? 'સુરત • સંગઠન • સેવા' : 'Charitable Trust Surat'}
              </span>
            </div>
          </Link>

          {/* Center: Single-Row Inline Navigation Links with Sliding Burgundy Pill (Desktop) */}
          <nav
            ref={navContainerRef}
            aria-label="Primary Navigation"
            className="relative hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {/* Animated Sliding Burgundy Selection Pill */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-xl bg-primary shadow-sm transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />

            <NavLink
              to="/"
              end
              ref={(el) => (tabRefs.current.home = el)}
              className={() => navLinkClass('home')}
            >
              <span>{t('home')}</span>
            </NavLink>

            {/* About Dropdown */}
            <div
              ref={(el) => (tabRefs.current.about = el)}
              className="relative z-10 nav-dropdown-container"
              onMouseEnter={() => handleNavMouseEnter('about')}
              onMouseLeave={handleNavMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleNavToggle('about')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-label text-xs xl:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                  activeNavKey === 'about'
                    ? 'text-on-primary'
                    : activeNavDropdown === 'about'
                    ? 'bg-sand-tint/80 text-primary'
                    : 'text-on-surface/85 hover:text-primary'
                }`}
              >
                <span>{t('about')}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    activeNavDropdown === 'about'
                      ? activeNavKey === 'about'
                        ? 'rotate-180 text-sand'
                        : 'rotate-180 text-primary'
                      : ''
                  }`}
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-2 w-56 z-50 transition-all duration-150 ${
                  activeNavDropdown === 'about'
                    ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="liquid-glass rounded-xl p-1.5 flex flex-col gap-0.5">
                  <Link
                    to="/about"
                    onClick={() => setActiveNavDropdown(null)}
                    className="flex items-center gap-2.5 min-h-[40px] px-3 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>{t('history')}</span>
                  </Link>
                  <Link
                    to="/committee"
                    onClick={() => setActiveNavDropdown(null)}
                    className="flex items-center gap-2.5 min-h-[40px] px-3 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                    <span>{t('committee')}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Directory Dropdown */}
            <div
              ref={(el) => (tabRefs.current.directory = el)}
              className="relative z-10 nav-dropdown-container"
              onMouseEnter={() => handleNavMouseEnter('directory')}
              onMouseLeave={handleNavMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleNavToggle('directory')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-label text-xs xl:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                  activeNavKey === 'directory'
                    ? 'text-on-primary'
                    : activeNavDropdown === 'directory'
                    ? 'bg-sand-tint/80 text-primary'
                    : 'text-on-surface/85 hover:text-primary'
                }`}
              >
                <span>{t('directory')}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    activeNavDropdown === 'directory'
                      ? activeNavKey === 'directory'
                        ? 'rotate-180 text-sand'
                        : 'rotate-180 text-primary'
                      : ''
                  }`}
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-2 w-56 z-50 transition-all duration-150 ${
                  activeNavDropdown === 'directory'
                    ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="liquid-glass rounded-xl p-1.5 flex flex-col gap-0.5">
                  <Link
                    to="/members"
                    onClick={() => setActiveNavDropdown(null)}
                    className="flex items-center gap-2.5 min-h-[40px] px-3 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                  >
                    <Users className="w-4 h-4 text-secondary shrink-0" />
                    <span>{t('members')}</span>
                  </Link>
                  <Link
                    to="/families"
                    onClick={() => setActiveNavDropdown(null)}
                    className="flex items-center gap-2.5 min-h-[40px] px-3 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                  >
                    <Layers className="w-4 h-4 text-secondary shrink-0" />
                    <span>{t('families')}</span>
                  </Link>
                </div>
              </div>
            </div>

            <NavLink
              to="/education"
              ref={(el) => (tabRefs.current.education = el)}
              className={() => navLinkClass('education')}
            >
              <span>{t('education')}</span>
            </NavLink>
            <NavLink
              to="/gallery"
              ref={(el) => (tabRefs.current.gallery = el)}
              className={() => navLinkClass('gallery')}
            >
              <span>{t('gallery')}</span>
            </NavLink>
            <NavLink
              to="/contact"
              ref={(el) => (tabRefs.current.contact = el)}
              className={() => navLinkClass('contact')}
            >
              <span>{t('contact')}</span>
            </NavLink>
          </nav>

          {/* Right: Search + Log in + Settings + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchModalOpen(true);
                setUserDropdownOpen(false);
                setSettingsDropdownOpen(false);
                setActiveNavDropdown(null);
              }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 rounded-xl border border-outline bg-surface/65 text-primary hover:bg-sand-tint transition-colors font-label text-xs font-semibold"
              aria-label={t('search')}
              title={t('search')}
            >
              <Search className="w-4 h-4 text-primary shrink-0" />
              <span className="hidden md:inline">{t('search')}</span>
            </button>
            {isAuthenticated ? (
              <div className="relative user-dropdown-container">
                <button
                  type="button"
                  onClick={() => {
                    setUserDropdownOpen(!userDropdownOpen);
                    setSettingsDropdownOpen(false);
                    setActiveNavDropdown(null);
                  }}
                  className="inline-flex items-center gap-2 min-h-[38px] px-2.5 py-1 rounded-xl bg-sand-tint/80 text-primary border border-outline hover:border-primary transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-primary text-on-primary flex items-center justify-center font-label text-xs font-bold shrink-0">
                    {user?.memberProfile?.fullNameEnglish?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                  </span>
                  <span className="hidden xl:inline font-label text-xs font-semibold max-w-[110px] truncate">
                    {user?.memberProfile?.fullNameGujarati || user?.email?.split('@')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-12 w-64 liquid-glass rounded-xl p-2 z-50 animate-modal-in">
                    <div className="px-2.5 py-2 border-b border-outline-subtle mb-1">
                      <p className="font-label text-[11px] text-on-surface-muted">{t('login')}</p>
                      <p className="font-title text-sm font-bold text-primary truncate">
                        {user?.memberProfile?.fullNameEnglish || user?.email}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 font-label text-[10px] rounded-full bg-sand-tint text-primary border border-outline capitalize">
                        {t(user?.role)}
                      </span>
                    </div>

                    <Link
                      to={isAdmin ? '/admin' : '/dashboard'}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 min-h-[40px] px-2.5 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                    >
                      {isAdmin ? (
                        <Shield className="w-4 h-4 text-secondary shrink-0" />
                      ) : (
                        <LayoutDashboard className="w-4 h-4 text-secondary shrink-0" />
                      )}
                      <span>{isAdmin ? t('adminDashboard') : t('memberDashboard')}</span>
                    </Link>

                    {!isAdmin && (
                      <Link
                        to="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 min-h-[40px] px-2.5 rounded-lg hover:bg-sand-tint text-on-surface font-label text-xs font-medium transition-colors"
                      >
                        <User className="w-4 h-4 text-secondary shrink-0" />
                        <span>{isGujarati ? 'મારું પ્રોફાઇલ & ID' : 'My Profile & ID'}</span>
                      </Link>
                    )}

                    <div className="border-t border-outline-subtle my-1" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 min-h-[40px] px-2.5 rounded-lg hover:bg-error-container text-error font-label text-xs font-medium transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      <span>{t('logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-3 min-h-[38px] rounded-xl text-on-surface/85 hover:text-primary hover:bg-sand-tint/70 transition-colors font-label text-xs xl:text-[13px] font-medium whitespace-nowrap"
                >
                  {isGujarati ? 'પ્રવેશ' : 'Log in'}
                </Link>
                <Link
                  to="/register"
                  className="hidden xl:inline-flex items-center justify-center px-3 min-h-[38px] rounded-xl text-secondary border border-outline hover:bg-sand-tint/80 transition-colors font-label text-xs font-semibold whitespace-nowrap"
                >
                  {isGujarati ? 'નોંધણી' : 'Sign up'}
                </Link>
              </div>
            )}

            {/* Settings Button */}
            <div className="relative settings-dropdown-container">
              <button
                type="button"
                onClick={() => {
                  setSettingsDropdownOpen(!settingsDropdownOpen);
                  setUserDropdownOpen(false);
                  setActiveNavDropdown(null);
                }}
                className={`inline-flex items-center justify-center min-h-[38px] min-w-[38px] px-2 rounded-xl border transition-colors ${
                  settingsDropdownOpen
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface/60 text-on-surface border-outline hover:bg-sand-tint'
                }`}
                aria-label="Settings"
                title={isGujarati ? 'સેટિંગ્સ' : 'Settings'}
              >
                <Settings className={`w-4 h-4 ${settingsDropdownOpen ? 'text-sand' : 'text-primary'}`} />
              </button>

              {settingsDropdownOpen && (
                <div className="absolute right-0 top-12 w-72 liquid-glass rounded-xl p-gutter-md z-50 flex flex-col gap-gutter-xs animate-modal-in">
                  {/* Language Toggle inside Settings */}
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-subtle mb-gutter-xs">
                    <span className="font-label text-label-md text-on-surface-muted">
                      Language • ભાષા
                    </span>
                    <div className="inline-flex rounded-lg border border-outline overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setLanguage('en')}
                        className={`px-3 py-1 font-label text-label-sm transition-colors ${
                          language === 'en'
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface text-on-surface hover:bg-sand-tint'
                        }`}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        onClick={() => setLanguage('gu')}
                        className={`px-3 py-1 font-label text-label-sm transition-colors ${
                          language === 'gu'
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
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-sm rounded-lg hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                  >
                    <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                    <span>{isGujarati ? 'સંચાલક પ્રવેશ (Admin)' : 'Admin Login'}</span>
                  </Link>

                  <Link
                    to="/contact"
                    onClick={() => setSettingsDropdownOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-sm rounded-lg hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
                  >
                    <Mail className="w-5 h-5 text-secondary shrink-0" />
                    <span>{isGujarati ? 'સંપર્ક (Contact Us)' : 'Contact Us'}</span>
                  </Link>

                  <a
                    href="tel:+919825012345"
                    onClick={() => setSettingsDropdownOpen(false)}
                    className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-sm rounded-lg hover:bg-sand-tint text-on-surface font-label text-label-md transition-colors"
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
              className="lg:hidden inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-xl border border-outline bg-surface/60 text-primary hover:bg-sand-tint transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-[1280px] mx-auto mt-2 liquid-glass rounded-2xl px-gutter-md pt-gutter-sm pb-gutter-lg space-y-1 max-h-[calc(100vh-110px)] overflow-y-auto animate-modal-in">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-gutter-sm min-h-[44px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-lg"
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
                className="flex items-center gap-gutter-sm min-h-[42px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-md"
              >
                {t('history')}
              </Link>
              <Link
                to="/committee"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-gutter-sm min-h-[42px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-md"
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
                className="flex items-center gap-gutter-sm min-h-[42px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-md"
              >
                {t('members')}
              </Link>
              <Link
                to="/families"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-gutter-sm min-h-[42px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-md"
              >
                {t('families')}
              </Link>
            </div>

            {[
              { to: '/education', label: t('education'), icon: GraduationCap },
              { to: '/gallery', label: t('gallery'), icon: Images },
              { to: '/contact', label: t('contact'), icon: Mail },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-gutter-sm min-h-[42px] px-gutter-md rounded-xl text-on-surface hover:bg-sand-tint font-label text-label-md"
                >
                  <Icon className="w-4 h-4 text-secondary shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {isAuthenticated ? (
              <div className="pt-gutter-md border-t border-outline-subtle">
                <Link
                  to={isAdmin ? '/admin' : '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full min-h-[48px] rounded-xl bg-primary text-on-primary font-label text-label-lg"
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
                    className="flex items-center justify-center min-h-[46px] rounded-xl bg-surface border border-secondary text-secondary font-label text-label-md"
                  >
                    {isGujarati ? 'પ્રવેશ (Sign In)' : 'Sign In'}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center min-h-[46px] rounded-xl bg-primary text-on-primary font-label text-label-md"
                  >
                    {isGujarati ? 'નોંધણી (Sign Up)' : 'Sign Up'}
                  </Link>
                </div>

                <Link
                  to="/login?type=admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-gutter-xs w-full min-h-[46px] rounded-xl bg-sand-tint border border-outline text-primary font-label text-label-md"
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
