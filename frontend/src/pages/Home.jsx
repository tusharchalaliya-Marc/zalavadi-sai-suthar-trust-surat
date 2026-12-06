import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Home as HomeIcon,
  Calendar,
  Briefcase,
  HeartHandshake,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Search,
  UserPlus,
  BookOpen,
  Heart,
  Newspaper,
  Ticket,
  Images,
  CheckCircle2,
  Trees,
  Store,
  UserSearch,
  Play
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import GlobalSearchModal from '../components/GlobalSearchModal';

function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const { t, isGujarati } = useLanguage();
  const [stats, setStats] = useState(null);
  const [featuredPhotos, setFeaturedPhotos] = useState([]);

  useEffect(() => {
    api.get('/stats/public')
      .then((res) => res.success && setStats(res.stats))
      .catch(console.error);

    api.get('/gallery', { featured: 'true' })
      .then((res) => res.success && setFeaturedPhotos(res.photos.slice(0, 4)))
      .catch(console.error);
  }, []);

  return (
    <div className="bg-background text-on-background">
      {/* SECTION 2: HERO WITH COMMUNITY BHAVAN CARD (Fits cleanly above the fold) */}
      <section className="min-h-[calc(100vh-88px)] flex items-center py-4 sm:py-6 lg:py-8 bg-background relative overflow-hidden">
        {/* Subtle ambient warm glow behind Hero */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sand/25 blur-3xl" aria-hidden="true" />
        <div className="max-w-[1280px] w-full mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative">
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 animate-fade-in-up">
            <div className="inline-flex items-center gap-gutter-xs self-start px-3.5 py-1.5 rounded-full liquid-glass-pill text-on-sand-tint">
              <Sparkles className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm sm:text-label-md">
                {isGujarati
                  ? 'સંગઠન એ જ શક્તિ • ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત'
                  : 'Unity is Strength • Zalavadi Sai Suthar Charitable Trust Surat'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] leading-[1.15] text-primary text-balance">
              {isGujarati
                ? 'શિક્ષણ, સંસ્કાર અને સમૃદ્ધિનું સંગમ'
                : 'United in Heritage, Advancing Through Education & Service'}
            </h1>

            <p className="font-body text-sm sm:text-base text-on-surface max-w-prose text-pretty leading-relaxed">
              {isGujarati
                ? 'ઝાલાવાડ તથા સમગ્ર વિશ્વમાં વસતા ઝાલાવાડી સઈ સુથાર જ્ઞાતિ પરિવારોનું સત્તાવાર ડિજિટલ પોર્ટલ. સભ્ય નોંધણી, પારિવારિક વૃક્ષ, વિદ્યાર્થી શિષ્યવૃત્તિ, વ્યવસાય નેટવર્ક અને સમાજ કલ્યાણ પ્રવૃત્તિઓ.'
                : 'Welcome to the official digital home of Zalavadi Sai Suthar Charitable Trust Surat — connecting every generation with our verified family directory, student scholarships, community events, and transparent charitable seva.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/members"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-surface text-secondary border border-secondary hover:bg-sand-tint hover:-translate-y-0.5 transition-all duration-200 font-label text-sm font-semibold"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{t('members')}</span>
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-secondary text-on-secondary hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 font-label text-sm font-semibold"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>{t('register')}</span>
              </Link>
              <Link
                to="/donations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-primary text-on-primary hover:bg-maroon hover:-translate-y-0.5 transition-all duration-200 font-label text-sm font-semibold shadow-sm"
              >
                <HeartHandshake className="w-4 h-4 text-sand" aria-hidden="true" />
                <span>{t('donateNow')}</span>
              </Link>
            </div>
          </div>

          {/* Community Bhavan Photo Card */}
          <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <article className="liquid-glass rounded-2xl overflow-hidden hover-lift">
              <div className="overflow-hidden">
                <img
                  src="/pictures/samaj-06.jpeg"
                  alt="ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત"
                  className="w-full h-48 sm:h-56 object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-headline text-base sm:text-lg font-bold text-primary leading-snug">
                      {isGujarati ? 'ઝાલાવાડી સઈ સુથાર સમાજ ભવન' : 'Zalavadi Sai Suthar Samaj Bhavan'}
                    </h2>
                    <p className="font-body text-xs sm:text-sm text-on-surface-muted">
                      {isGujarati ? 'સુરત, ગુજરાત' : 'Surat, Gujarat'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success-container text-on-success-container shrink-0 animate-hero-float">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-label text-xs font-semibold">
                      {isGujarati ? 'સત્તાવાર પોર્ટલ' : 'Verified Trust'}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-outline-subtle">
                  <div className="flex flex-col">
                    <span className="font-headline text-lg sm:text-xl font-bold text-primary tabular-nums">
                      {stats ? stats.totalMembers : '...'}
                    </span>
                    <span className="font-label text-xs text-on-surface-muted">
                      {isGujarati ? 'સભ્યો' : 'Members'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-lg sm:text-xl font-bold text-primary tabular-nums">
                      {stats ? stats.totalFamilies : '...'}
                    </span>
                    <span className="font-label text-xs text-on-surface-muted">
                      {isGujarati ? 'પરિવારો' : 'Families'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-lg sm:text-xl font-bold text-primary tabular-nums">
                      {stats ? stats.villagesCount : '...'}
                    </span>
                    <span className="font-label text-xs text-on-surface-muted">
                      {isGujarati ? 'ગામડા' : 'Villages'}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: 6 LIVE COMMUNITY STATS */}
      <section className="py-section-sm bg-surface border-y border-outline-subtle">
        <RevealSection className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
                      <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                        <div className="flex items-center gap-gutter-xs text-secondary">
                          <Users className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span className="font-label text-label-md truncate">{t('totalMembers')}</span>
                        </div>
                        <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                          {stats ? stats.totalMembers : '...'}
                        </span>
                      </div>

                        <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                          <div className="flex items-center gap-gutter-xs text-secondary">
                            <HomeIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                            <span className="font-label text-label-md truncate">{t('totalFamilies')}</span>
                          </div>
                          <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                            {stats ? stats.totalFamilies : '...'}
                          </span>
                        </div>

                          <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                            <div className="flex items-center gap-gutter-xs text-secondary">
                              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
                              <span className="font-label text-label-md truncate">{t('connectedVillages')}</span>
                            </div>
                            <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                              {stats ? stats.villagesCount : '...'}
                            </span>
                          </div>

                            <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                              <div className="flex items-center gap-gutter-xs text-secondary">
                                <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
                                <span className="font-label text-label-md truncate">{t('eventsOrganized')}</span>
                              </div>
                              <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                                {stats ? stats.totalEvents : '...'}
                              </span>
                            </div>

                              <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                                <div className="flex items-center gap-gutter-xs text-secondary">
                                  <Briefcase className="w-5 h-5 shrink-0" aria-hidden="true" />
                                  <span className="font-label text-label-md truncate">{t('businessesCount')}</span>
                                </div>
                                <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums">
                                  {stats ? stats.totalBusinesses : '...'}
                                </span>
                              </div>

                                <div className="bg-background border border-outline rounded p-gutter-md flex flex-col gap-gutter-xs hover-lift">
                                  <div className="flex items-center gap-gutter-xs text-secondary">
                                    <HeartHandshake className="w-5 h-5 shrink-0" aria-hidden="true" />
                                    <span className="font-label text-label-md truncate">{t('totalDonations')}</span>
                                  </div>
                                  <span className="font-headline text-headline-md sm:text-headline-lg text-primary tabular-nums break-words">
                                    {stats ? `₹${Number(stats.totalDonationAmount || 0).toLocaleString('en-IN')}` : '...'}
                                  </span>
                                </div>
                              </div>
                            </RevealSection>
                          </section>

                          {/* SECTION 4: WELCOME & 3 PILLARS */}
                          <section className="py-section-sm sm:py-section-lg bg-background">
                            <RevealSection className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                              <div className="lg:col-span-5 bg-sand-tint border border-outline rounded p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
                                <span className="font-label text-label-md text-secondary">
                                  {isGujarati ? 'સુસ્વાગતમ્ • સમાજ પરિચય' : 'સુસ્વાગતમ્ • Welcome'}
                                </span>
                                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary text-balance">
                                  {isGujarati
                                    ? 'સમસ્ત ઝાલાવાડી સઈ સુથાર પરિવારોનું ડિજિટલ ઘર'
                                    : 'A Warm Home for Every Zalavadi Sai Suthar Family'}
                                </h2>
                                <p className="font-body text-body-md text-on-surface text-pretty">
                                  {isGujarati
                                    ? 'ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરતના આ ડિજિટલ માધ્યમ દ્વારા આપણી જ્ઞાતિની પરંપરા, એકતા અને ભાવિ પેઢીના વિકાસનો સંકલ્પ સાકાર થઈ રહ્યો છે.'
                                    : 'Our Charitable Trust exists to honor elders with dignity, empower youth through education, and preserve our shared traditions across generations.'}
                                </p>
                                <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                                  <Link
                                    to="/about"
                                    className="inline-flex items-center gap-gutter-xs text-secondary hover:text-primary font-label text-label-lg"
                                  >
                                    <span>{isGujarati ? 'ઇતિહાસ અને બંધારણ વાંચો' : 'Read Our History & Rules'}</span>
                                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                  </Link>
                                </div>
                              </div>

                              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                                <article className="bg-surface border border-outline rounded p-gutter-lg flex flex-col gap-gutter-sm">
                                  <div className="w-12 h-12 rounded bg-sand-tint text-primary flex items-center justify-center border border-outline">
                                    <Users className="w-6 h-6" aria-hidden="true" />
                                  </div>
                                  <h3 className="font-headline text-title-lg text-primary">
                                    {isGujarati ? 'એકતા • Unity' : 'Unity • એકતા'}
                                  </h3>
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'વેરિફાઇડ પરિવાર વૃક્ષ દ્વારા વતન અને શહેરના દરેક પરિવારોને જોડવું.'
                                      : 'Strengthening family bonds across native villages and Surat through verified family trees.'}
                                  </p>
                                </article>

                                <article className="bg-surface border border-outline rounded p-gutter-lg flex flex-col gap-gutter-sm">
                                  <div className="w-12 h-12 rounded bg-sand-tint text-primary flex items-center justify-center border border-outline">
                                    <BookOpen className="w-6 h-6" aria-hidden="true" />
                                  </div>
                                  <h3 className="font-headline text-title-lg text-primary">
                                    {isGujarati ? 'શિક્ષણ • Education' : 'Education • શિક્ષણ'}
                                  </h3>
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'તેજસ્વી વિદ્યાર્થી સન્માન, નોટબુક વિતરણ અને ઉચ્ચ શિક્ષણ શિષ્યવૃત્તિ.'
                                      : 'Merit awards, notebook distribution, and higher-education scholarships for deserving students.'}
                                  </p>
                                </article>

                                <article className="bg-surface border border-outline rounded p-gutter-lg flex flex-col gap-gutter-sm">
                                  <div className="w-12 h-12 rounded bg-sand-tint text-primary flex items-center justify-center border border-outline">
                                    <Heart className="w-6 h-6" aria-hidden="true" />
                                  </div>
                                  <h3 className="font-headline text-title-lg text-primary">
                                    {isGujarati ? 'સેવા • Service' : 'Service • સેવા'}
                                  </h3>
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'તબીબી રાહત, વરિષ્ઠ નાગરિક સહાય, ગૌ સેવા અને પારદર્શક કલ્યાણ ફંડ.'
                                      : 'Medical relief, senior citizen support, Gau Seva, and transparent community welfare funds.'}
                                  </p>
                                </article>
                              </div>
                            </RevealSection>
                          </section>

                          {/* SECTION 5: QUICK NAVIGATION (1x6 Editorial Cards) */}
                          <section className="py-section-sm sm:py-section-lg bg-surface border-y border-outline-subtle">
                            <RevealSection className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
                              <div className="text-center max-w-2xl mx-auto space-y-2">
                                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                  {t('quickLinks')}
                                </h2>
                                <p className="font-body text-body-md text-on-surface-muted">
                                  {isGujarati
                                    ? 'પરિવારો, વિદ્યાર્થીઓ અને વેપારીઓ માટે સમાજ પોર્ટલના મુખ્ય વિભાગો'
                                    : 'Direct access to every service for families, students, and businesses.'}
                                </p>
                              </div>

                              <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0 items-stretch">
                                {[
                                  {
                                    to: '/members',
                                    icon: Users,
                                    title: isGujarati ? 'સભ્ય ડિરેક્ટરી' : 'Directory',
                                    desc: isGujarati
                                      ? 'ગામ, વ્યવસાય કે બ્લડ ગ્રૂપ મુજબ સભ્યો અને પરિવારો શોધો.'
                                      : 'Search verified members and family trees by village.',
                                    meta: stats ? `${stats.totalMembers} ${isGujarati ? 'સભ્યો' : 'Members'}` : (isGujarati ? 'સભ્યો જુઓ' : 'Browse'),
                                  },
                                  {
                                    to: '/education',
                                    icon: GraduationCap,
                                    title: isGujarati ? 'શિક્ષણ સહાય' : 'Education',
                                    desc: isGujarati
                                      ? 'તેજસ્વી વિદ્યાર્થી સન્માન અને ટ્રસ્ટ સ્કોલરશિપ યોજનાઓ.'
                                      : 'Student achievements and annual Trust scholarships.',
                                    meta: isGujarati ? 'સ્કોલરશિપ' : 'Scholarships',
                                  },
                                  {
                                    to: '/business',
                                    icon: Briefcase,
                                    title: isGujarati ? 'વેપાર નેટવર્ક' : 'Businesses',
                                    desc: isGujarati
                                      ? 'સમાજના ઉદ્યોગપતિઓ, કારીગરો અને વેપારીઓની યાદી.'
                                      : 'Connect with community entrepreneurs and artisans.',
                                    meta: stats ? `${stats.totalBusinesses} ${isGujarati ? 'વ્યવસાય' : 'Listings'}` : (isGujarati ? 'ડિરેક્ટરી' : 'Directory'),
                                  },
                                  {
                                    to: '/events',
                                    icon: Calendar,
                                    title: isGujarati ? 'કાર્યક્રમો' : 'Events',
                                    desc: isGujarati
                                      ? 'આગામી સ્નેહમિલન, મેડિકલ કેમ્પ અને ઓનલાઇન RSVP પાસ.'
                                      : 'Upcoming Snehmilan gatherings and RSVP passes.',
                                    meta: stats ? `${stats.totalEvents} ${isGujarati ? 'કાર્યક્રમો' : 'Events'}` : (isGujarati ? 'કાર્યક્રમો' : 'Calendar'),
                                  },
                                  {
                                    to: '/news',
                                    icon: Newspaper,
                                    title: isGujarati ? 'સમાચાર & બેસણું' : 'News & Besnu',
                                    desc: isGujarati
                                      ? 'ટ્રસ્ટના સત્તાવાર પરિપત્રો, જાહેરાતો અને શ્રદ્ધાંજલિ.'
                                      : 'Official trust circulars, updates, and notices.',
                                    meta: isGujarati ? 'જાહેરાતો' : 'Updates',
                                  },
                                  {
                                    to: '/donations',
                                    icon: HeartHandshake,
                                    title: isGujarati ? 'દાન અને સેવા' : 'Donations',
                                    desc: isGujarati
                                      ? 'UPI કે બેંક દ્વારા દાન અને 80G રસીદ ડાઉનલોડ કરો.'
                                      : 'Contribute transparently and download 80G receipts.',
                                    meta: isGujarati ? 'સેવા ફંડ' : 'Seva Fund',
                                  },
                                ].map((card) => {
                                  const Icon = card.icon;
                                  return (
                                    <Link
                                      key={card.to}
                                      to={card.to}
                                      className="group min-w-[215px] sm:min-w-[225px] lg:min-w-0 snap-start rounded-2xl p-4 flex flex-col justify-between gap-4 bg-primary text-on-primary border border-outline/40 hover:bg-[#461129] hover:border-sand/75 hover:-translate-y-1 transition-all duration-200"
                                    >
                                      <div className="flex flex-col gap-3">
                                        <div className="flex items-center justify-between">
                                          <div className="w-10 h-10 rounded-xl bg-white/10 border border-sand/30 flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5 text-sand" aria-hidden="true" />
                                          </div>
                                          <ChevronRight
                                            className="w-4 h-4 text-sand/70 group-hover:text-sand group-hover:translate-x-0.5 transition-all"
                                            aria-hidden="true"
                                          />
                                        </div>

                                        <div className="space-y-1">
                                          <h3 className="font-headline text-sm xl:text-base font-bold text-white leading-snug">
                                            {card.title}
                                          </h3>
                                          <p className="font-body text-xs text-white/75 leading-relaxed line-clamp-2">
                                            {card.desc}
                                          </p>
                                        </div>
                                      </div>

                                      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-sand">
                                        <span className="tabular-nums">{card.meta}</span>
                                        <span className="opacity-75 group-hover:opacity-100 transition-opacity">
                                          {isGujarati ? 'જુઓ' : 'Open'}
                                        </span>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </RevealSection>
                          </section>

                          {/* SECTION 8: COMMUNITY GALLERY PREVIEW */}
                          <section className="py-section-sm sm:py-section-lg bg-background">
                            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
                              <div className="flex items-end justify-between gap-gutter-md">
                                <div>
                                  <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                    {t('photoSpotlight')}
                                  </h2>
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'સમાજના મહોત્સવો, સન્માન સમારોહ અને સેવાકીય પ્રવૃત્તિઓની સ્મૃતિઓ'
                                      : 'Moments from our gatherings, student awards, and seva initiatives.'}
                                  </p>
                                </div>
                                <Link
                                  to="/gallery"
                                  className="inline-flex items-center gap-gutter-xs text-secondary hover:text-primary font-label text-label-lg shrink-0"
                                >
                                  <span>{t('viewAll')}</span>
                                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                </Link>
                              </div>

                              {featuredPhotos.length === 0 ? (
                                <div className="bg-surface border border-outline rounded p-gutter-xl text-center space-y-2">
                                  <Images className="w-10 h-10 text-on-surface-muted mx-auto" aria-hidden="true" />
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'હજુ સુધી કોઈ ફોટો કે વિડિયો ઉમેરેલ નથી. એડમિન / સુપર એડમિન દ્વારા અપલોડ કરવામાં આવશે.'
                                      : 'No photos or videos added yet. Admin / Super Admin will upload soon.'}
                                  </p>
                                </div>
                              ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                                  {featuredPhotos.map((photo) => {
                                    const isVideo =
                                      photo.mediaType === 'video' ||
                                      /\.(mp4|webm|mov|avi|mkv|m4v)(\?|$)/i.test(photo.imageUrl || '');
                                    return (
                                      <Link
                                        key={photo._id}
                                        to="/gallery"
                                        className="group bg-surface border border-outline rounded overflow-hidden flex flex-col hover-lift"
                                      >
                                          <div className="relative h-52 bg-primary overflow-hidden">
                                            {isVideo ? (
                                              <video src={photo.imageUrl} className="w-full h-full object-cover" muted playsInline />
                                            ) : (
                                              <img
                                                src={photo.imageUrl}
                                                alt={photo.titleGujarati}
                                                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                              />
                                            )}
                                            {isVideo && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full liquid-glass-dark text-sand font-label text-label-sm">
                          <Play className="w-3 h-3 fill-current" />
                          <span>VIDEO</span>
                        </span>
                      )}
                    </div>
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-md text-primary line-clamp-1">
                        {isGujarati ? photo.titleGujarati : photo.titleEnglish || photo.titleGujarati}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-muted line-clamp-1">
                        {photo.albumName || (isGujarati ? 'વાર્ષિક મહોત્સવ' : 'Annual Fest')}
                        {photo.caption ? ` • ${photo.caption}` : ''}
                      </span>
                    </div>
                  </Link>
                                          );
              })}
                                        </div>
          )}
                                      </div>
      </section>

      {/* SECTION 9: DONATION CALLOUT BANNER */}
                              <section className="py-section-sm bg-background pb-section-lg">
                                <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl">
                                  <div className="bg-primary text-on-primary border border-outline rounded p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
                                    <div className="flex flex-col gap-gutter-sm max-w-2xl">
                                      <span className="font-label text-label-md text-sand">
                                        {isGujarati ? 'દાન અને સેવા • Seva & Contribution' : 'Seva & Contribution • દાન અને સેવા'}
                                      </span>
                                      <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-primary text-balance">
                                        {isGujarati
                                          ? 'સમાજ ભવન, વિદ્યાર્થી શિક્ષણ સહાય, તબીબી રાહત અને ગૌ સેવામાં સહયોગ આપો'
                                          : 'Support Samaj Bhavan, Education Aid, Medical Relief & Gau Seva'}
                                      </h2>
                                      <p className="font-body text-body-md text-on-primary/90">
                                        {isGujarati
                                          ? 'આપનું દરેક દાન ટ્રસ્ટ દ્વારા ચકાસવામાં આવે છે અને પારદર્શક રસીદ તથા દાતાઓની યાદી ઉપલબ્ધ રહે છે.'
                                          : 'Every contribution is verified by Trust administrators with instant downloadable receipts and transparent honor roll records.'}
                                      </p>
                                    </div>
                                    <Link
                                      to="/donations"
                                      className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded bg-sand text-on-sand hover:bg-surface transition-colors duration-state-change font-label text-label-lg shrink-0"
                                    >
                                      <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                                      <span>{t('donateNow')}</span>
                                    </Link>
                                  </div>
                                </div>
                              </section>
                            </div>
                            );
}
