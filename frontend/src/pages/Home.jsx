import React, { useState, useEffect } from 'react';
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

export default function Home() {
  const { t, isGujarati } = useLanguage();
  const [stats, setStats] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [featuredPhotos, setFeaturedPhotos] = useState([]);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [homeSearchTerm, setHomeSearchTerm] = useState('');
  const [selectedPill, setSelectedPill] = useState('Members');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchModalOpen(true);
  };

  useEffect(() => {
    api.get('/stats/public')
      .then((res) => res.success && setStats(res.stats))
      .catch(console.error);

    api.get('/events', { status: 'upcoming' })
      .then((res) => res.success && setUpcomingEvents(res.events.slice(0, 3)))
      .catch(console.error);

    api.get('/news')
      .then((res) => res.success && setLatestNews(res.news.slice(0, 4)))
      .catch(console.error);

    api.get('/gallery', { featured: 'true' })
      .then((res) => res.success && setFeaturedPhotos(res.photos.slice(0, 4)))
      .catch(console.error);
  }, []);

  const regularNews = latestNews.filter((n) => n.category !== 'besnu').slice(0, 2);
  const besnuNotices = latestNews.filter((n) => n.category === 'besnu').slice(0, 2);

  const searchPills = [
    { id: 'Members', label: isGujarati ? 'સભ્યો' : 'Members', icon: UserSearch },
    { id: 'Families', label: isGujarati ? 'પરિવારો' : 'Families', icon: Trees },
    { id: 'Business', label: isGujarati ? 'વેપાર' : 'Business', icon: Store },
    { id: 'Events', label: isGujarati ? 'કાર્યક્રમો' : 'Events', icon: Calendar },
  ];

  return (
    <div className="bg-background text-on-background">
      {/* SECTION 1: CENTERED SEARCH WITH CATEGORY PILLS */}
      <section className="bg-sand-tint border-b border-outline py-gutter-lg">
        <div className="max-w-[920px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col items-center gap-gutter-md">
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm" role="tablist" aria-label="Search Category">
            {searchPills.map((pill) => {
              const Icon = pill.icon;
              const isSelected = selectedPill === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setSelectedPill(pill.id)}
                  className={`min-h-[44px] sm:min-h-[48px] px-gutter-md sm:px-gutter-lg rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs transition-colors duration-state-change ${isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface border border-outline hover:border-primary'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-sand' : 'text-secondary'}`} aria-hidden="true" />
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="w-full flex items-center gap-gutter-sm liquid-glass rounded p-gutter-xs transition-shadow duration-300 focus-within:border-primary"
          >
            <div className="relative flex-1 flex items-center min-w-0">
              <Search className="w-5 h-5 text-on-surface-muted absolute left-gutter-md pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={homeSearchTerm}
                onChange={(e) => setHomeSearchTerm(e.target.value)}
                placeholder={
                  isGujarati
                    ? 'સભ્ય, પરિવાર, ગામ, વ્યવસાય કે સમાચાર શોધો...'
                    : `Search ${selectedPill} by name, native village, blood group, or profession...`
                }
                className="w-full min-h-[48px] pl-11 pr-gutter-md bg-transparent text-on-surface text-body-md placeholder-on-surface-muted border-0 focus:ring-0 outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md sm:px-gutter-lg rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-state-change shrink-0 font-label text-label-lg"
            >
              <span>{t('search')}</span>
            </button>
          </form>
        </div>
      </section>

      {/* SECTION 2: HERO WITH COMMUNITY BHAVAN CARD */}
              <section className="py-section-sm sm:py-section-lg bg-background relative overflow-hidden">
                {/* Subtle ambient warm glow behind Hero */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sand/25 blur-3xl" aria-hidden="true" />
                <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center relative">
                  <div className="lg:col-span-7 flex flex-col gap-gutter-lg animate-fade-in-up">
                    <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full liquid-glass-pill text-on-sand-tint">
                      <Sparkles className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                      <span className="font-label text-label-sm sm:text-label-md">
                        {isGujarati
                          ? 'સંગઠન એ જ શક્તિ • ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત'
                          : 'Unity is Strength • Zalavadi Sai Suthar Charitable Trust Surat'}
                      </span>
                    </div>

                    <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary text-balance">
                      {isGujarati
                        ? 'શિક્ષણ, સંસ્કાર અને સમૃદ્ધિનું સંગમ'
                        : 'United in Heritage, Advancing Through Education & Service'}
                    </h1>

                    <p className="font-body text-body-md sm:text-body-lg text-on-surface max-w-prose text-pretty">
                      {isGujarati
                        ? 'ઝાલાવાડ તથા સમગ્ર વિશ્વમાં વસતા ઝાલાવાડી સાઈ સુથાર જ્ઞાતિ પરિવારોનું સત્તાવાર ડિજિટલ પોર્ટલ. સભ્ય નોંધણી, પારિવારિક વૃક્ષ, વિદ્યાર્થી શિષ્યવૃત્તિ, વ્યવસાય નેટવર્ક અને સમાજ કલ્યાણ પ્રવૃત્તિઓ.'
                        : 'Welcome to the official digital home of Zalavadi Sai Suthar Charitable Trust Surat — connecting every generation with our verified family directory, student scholarships, community events, and transparent charitable seva.'}
                    </p>

                    <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                      <Link
                        to="/members"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded bg-surface text-secondary border border-secondary hover:bg-sand-tint transition-colors duration-state-change font-label text-label-lg"
                      >
                        <Users className="w-5 h-5" aria-hidden="true" />
                        <span>{t('members')}</span>
                      </Link>
                      <Link
                        to="/register"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-state-change font-label text-label-lg"
                      >
                        <UserPlus className="w-5 h-5" aria-hidden="true" />
                        <span>{t('register')}</span>
                      </Link>
                      <Link
                        to="/donations"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary hover:bg-secondary transition-colors duration-state-change font-label text-label-lg"
                      >
                        <HeartHandshake className="w-5 h-5 text-sand" aria-hidden="true" />
                        <span>{t('donateNow')}</span>
                      </Link>
                    </div>
                  </div>

                  {/* Community Bhavan Photo Card */}
                      <div className="lg:col-span-5 animate-fade-in-up">
                        <article className="liquid-glass rounded overflow-hidden hover-lift">
                          <div className="overflow-hidden">
                            <img
                              src="/pictures/samaj-06.jpeg"
                              alt="ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત"
                              className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 ease-out hover:scale-105"
                            />
                          </div>
                          <div className="p-gutter-lg flex flex-col gap-gutter-md">
                            <div className="flex items-start justify-between gap-gutter-sm">
                              <div>
                                <h2 className="font-headline text-title-lg text-primary">
                                  {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર સમાજ ભવન' : 'Zalavadi Sai Suthar Samaj Bhavan'}
                                </h2>
                                <p className="font-body text-body-md text-on-surface-muted">
                                  {isGujarati ? 'સુરત, ગુજરાત' : 'Surat, Gujarat'}
                                </p>
                              </div>
                                <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container shrink-0 animate-hero-float">
                                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                  <span className="font-label text-label-sm">
                                    {isGujarati ? 'સત્તાવાર પોર્ટલ' : 'Verified Trust'}
                                  </span>
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-outline-subtle">
                              <div className="flex flex-col">
                                <span className="font-headline text-title-lg text-primary tabular-nums">
                                  {stats ? stats.totalMembers : '...'}
                                </span>
                                <span className="font-label text-label-sm text-on-surface-muted">
                                  {isGujarati ? 'સભ્યો' : 'Members'}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-headline text-title-lg text-primary tabular-nums">
                                  {stats ? stats.totalFamilies : '...'}
                                </span>
                                <span className="font-label text-label-sm text-on-surface-muted">
                                  {isGujarati ? 'પરિવારો' : 'Families'}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-headline text-title-lg text-primary tabular-nums">
                                  {stats ? stats.villagesCount : '...'}
                                </span>
                                <span className="font-label text-label-sm text-on-surface-muted">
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
                <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl">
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
                            </div>
                          </section>

                          {/* SECTION 4: WELCOME & 3 PILLARS */}
                          <section className="py-section-sm sm:py-section-lg bg-background">
                            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                              <div className="lg:col-span-5 bg-sand-tint border border-outline rounded p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
                                <span className="font-label text-label-md text-secondary">
                                  {isGujarati ? 'સુસ્વાગતમ્ • સમાજ પરિચય' : 'સુસ્વાગતમ્ • Welcome'}
                                </span>
                                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary text-balance">
                                  {isGujarati
                                    ? 'સમસ્ત ઝાલાવાડી સાઈ સુથાર પરિવારોનું ડિજિટલ ઘર'
                                    : 'A Warm Home for Every Zalavadi Sai Suthar Family'}
                                </h2>
                                <p className="font-body text-body-md text-on-surface text-pretty">
                                  {isGujarati
                                    ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરતના આ ડિજિટલ માધ્યમ દ્વારા આપણી જ્ઞાતિની પરંપરા, એકતા અને ભાવિ પેઢીના વિકાસનો સંકલ્પ સાકાર થઈ રહ્યો છે.'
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
                            </div>
                          </section>

                          {/* SECTION 5: 6 EXPLORE PORTAL CARDS */}
                          <section className="py-section-sm sm:py-section-lg bg-surface border-y border-outline-subtle">
                            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
                              <div>
                                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                  {t('quickLinks')}
                                </h2>
                                <p className="font-body text-body-md text-on-surface-muted">
                                  {isGujarati
                                    ? 'પરિવારો, વિદ્યાર્થીઓ અને વેપારીઓ માટે સમાજ પોર્ટલના મુખ્ય વિભાગો'
                                    : 'Direct access to every service for families, students, and businesses.'}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                                {[
                                  {
                                    to: '/members',
                                    icon: Users,
                                    title: isGujarati ? 'સભ્ય અને પરિવાર ડિરેક્ટરી' : 'Member & Family Directory',
                                    desc: isGujarati
                                      ? 'ગામ, વ્યવસાય કે બ્લડ ગ્રૂપ મુજબ સભ્યો અને પરિવાર વૃક્ષ શોધો.'
                                      : 'Find members by village, profession, or blood group and view family trees.',
                                  },
                                  {
                                    to: '/education',
                                    icon: GraduationCap,
                                    title: isGujarati ? 'શિક્ષણ અને શિષ્યવૃત્તિ' : 'Education & Scholarships',
                                    desc: isGujarati
                                      ? 'વિદ્યાર્થી સિદ્ધિઓ અને ટ્રસ્ટની વાર્ષિક શિષ્યવૃત્તિ યોજનાઓ.'
                                      : 'Submit student achievements and apply for annual Trust scholarships.',
                                  },
                                  {
                                    to: '/business',
                                    icon: Briefcase,
                                    title: isGujarati ? 'વેપાર અને ઉદ્યોગ ડિરેક્ટરી' : 'Business Directory',
                                    desc: isGujarati
                                      ? 'સમાજના ઉદ્યોગસાહસિકો, કારીગરો અને વ્યાવસાયિકોનો સંપર્ક કરો.'
                                      : 'Support community entrepreneurs, artisans, and professionals.',
                                  },
                                  {
                                    to: '/events',
                                    icon: Calendar,
                                    title: isGujarati ? 'કાર્યક્રમો અને સ્નેહમિલન' : 'Events & Snehmilan',
                                    desc: isGujarati
                                      ? 'આગામી મેળાવડા, મેડિકલ કેમ્પ અને ઓનલાઇન RSVP પાસ મેળવો.'
                                      : 'View upcoming gatherings, medical camps, and download your RSVP pass.',
                                  },
                                  {
                                    to: '/news',
                                    icon: Newspaper,
                                    title: isGujarati ? 'સમાચાર અને બેસણું નોટિસ' : 'News & Besnu Notices',
                                    desc: isGujarati
                                      ? 'ટ્રસ્ટની જાહેરાતો, પરિપત્રો અને શ્રદ્ધાંજલિ નોટિસો.'
                                      : 'Official trust announcements, family celebrations, and condolence notices.',
                                  },
                                  {
                                    to: '/donations',
                                    icon: HeartHandshake,
                                    title: isGujarati ? 'દાન અને સેવા ફંડ' : 'Donations & Seva',
                                    desc: isGujarati
                                      ? 'UPI અથવા બેંક દ્વારા દાન કરો અને 80G રસીદ ડાઉનલોડ કરો.'
                                      : 'Contribute via UPI or bank transfer and download verified 80G receipts.',
                                  },
                                ].map((card) => {
                                  const Icon = card.icon;
                                  return (
                                    <Link
                                      key={card.to}
                                      to={card.to}
                                      className="bg-background border border-outline hover:border-primary rounded p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change"
                                    >
                                      <div className="flex flex-col gap-gutter-sm">
                                        <div className="flex items-center justify-between">
                                          <Icon className="w-6 h-6 text-secondary" aria-hidden="true" />
                                          <ArrowRight className="w-5 h-5 text-secondary" aria-hidden="true" />
                                        </div>
                                        <h3 className="font-headline text-title-lg text-primary">{card.title}</h3>
                                        <p className="font-body text-body-md text-on-surface-muted">{card.desc}</p>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </section>

                          {/* SECTION 6: UPCOMING EVENTS */}
                          <section className="py-section-sm sm:py-section-lg bg-background">
                            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
                              <div className="flex items-end justify-between gap-gutter-md">
                                <div>
                                  <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                    {t('upcomingEvents')}
                                  </h2>
                                  <p className="font-body text-body-md text-on-surface-muted">
                                    {isGujarati
                                      ? 'સમાજના ભવ્ય કાર્યક્રમો, સ્નેહમિલન અને સેવાકીય શિબિરો'
                                      : 'Gatherings, health camps, and cultural programs for the whole family.'}
                                  </p>
                                </div>
                                <Link
                                  to="/events"
                                  className="inline-flex items-center gap-gutter-xs text-secondary hover:text-primary font-label text-label-lg shrink-0"
                                >
                                  <span>{t('viewAll')}</span>
                                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                </Link>
                              </div>

                              {upcomingEvents.length === 0 ? (
                                <div className="bg-surface border border-outline rounded p-gutter-xl text-center text-body-md text-on-surface-muted">
                                  {isGujarati
                                    ? 'હાલમાં કોઈ આગામી કાર્યક્રમ જાહેર થયેલ નથી.'
                                    : 'No upcoming events scheduled at the moment.'}
                                </div>
                              ) : (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                                  {upcomingEvents.map((event) => (
                                    <article
                                      key={event._id}
                                      className="bg-surface border border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md"
                                    >
                                      <div className="flex flex-col gap-gutter-sm">
                                        <span className="self-start px-gutter-md py-gutter-xs rounded-full bg-sand-tint text-on-sand-tint border border-outline font-label text-label-sm">
                                          {event.date}
                                        </span>
                                        <h3 className="font-headline text-title-lg text-primary line-clamp-2">
                                          {isGujarati ? event.titleGujarati : event.titleEnglish || event.titleGujarati}
                                        </h3>
                                        <p className="font-body text-body-md text-on-surface-muted">
                                          {event.venue}
                                          {event.city ? `, ${event.city}` : ''}
                                        </p>
                                      </div>
                                      <footer className="pt-gutter-md border-t border-outline-subtle">
                                        <Link
                                          to="/events"
                                          className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[48px] px-gutter-lg rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-state-change font-label text-label-lg"
                                        >
                                          <Ticket className="w-5 h-5" aria-hidden="true" />
                                          <span>{t('registerNow')}</span>
                                        </Link>
                                      </footer>
                                    </article>
                                  ))}
                                </div>
                              )}
                            </div>
                          </section>

                          {/* SECTION 7: COMMUNITY NEWS & CALM BESNU NOTICES */}
                          <section className="py-section-sm sm:py-section-lg bg-surface border-y border-outline-subtle">
                            <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
                              {/* Community News */}
                              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                                <div className="flex items-end justify-between gap-gutter-sm">
                                  <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                    {t('latestNews')}
                                  </h2>
                                  <Link
                                    to="/news"
                                    className="inline-flex items-center gap-1 text-secondary hover:text-primary font-label text-label-md shrink-0"
                                  >
                                    <span>{t('viewAll')}</span>
                                    <ArrowRight className="w-4 h-4" />
                                  </Link>
                                </div>

                                {regularNews.length === 0 ? (
                                  <div className="bg-background border border-outline rounded p-gutter-lg text-body-md text-on-surface-muted">
                                    {isGujarati ? 'હાલમાં કોઈ નવા સમાચાર નથી.' : 'No announcements posted yet.'}
                                  </div>
                                ) : (
                                  regularNews.map((item) => (
                                    <article
                                      key={item._id}
                                      className="bg-background border border-outline rounded p-gutter-lg flex flex-col gap-gutter-xs"
                                    >
                                      <span className="font-label text-label-sm text-secondary">
                                        {item.category} • {item.publishDate}
                                      </span>
                                      <h3 className="font-headline text-title-lg text-primary">
                                        {isGujarati ? item.titleGujarati : item.titleEnglish || item.titleGujarati}
                                      </h3>
                                      <p className="font-body text-body-md text-on-surface-muted line-clamp-2">
                                        {isGujarati ? item.contentGujarati : item.contentEnglish || item.contentGujarati}
                                      </p>
                                    </article>
                                  ))
                                )}
                              </div>

                              {/* Calm Besnu Notices */}
                              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
                                  {isGujarati ? 'બેસણું / શ્રદ્ધાંજલિ નોટિસ' : 'Besnu Notices • બેસણું'}
                                </h2>

                                {besnuNotices.length === 0 ? (
                                  <div className="bg-besnu-surface border border-outline-subtle rounded p-gutter-lg text-body-md text-on-surface-muted">
                                    {isGujarati ? 'હાલમાં કોઈ બેસણું નોટિસ નથી.' : 'No condolence notices at present.'}
                                  </div>
                                ) : (
                                  besnuNotices.map((item) => (
                                    <article
                                      key={item._id}
                                      className="bg-besnu-surface border border-outline-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs"
                                    >
                                      <span className="font-label text-label-sm text-on-surface-muted">
                                        {isGujarati ? 'શ્રદ્ધાંજલિ' : 'Shraddhanjali'} • {item.publishDate}
                                      </span>
                                      <h3 className="font-headline text-title-lg text-primary">
                                        {isGujarati ? item.titleGujarati : item.titleEnglish || item.titleGujarati}
                                      </h3>
                                      <p className="font-body text-body-md text-on-surface line-clamp-3">
                                        {isGujarati ? item.contentGujarati : item.contentEnglish || item.contentGujarati}
                                      </p>
                                    </article>
                                  ))
                                )}
                              </div>
                            </div>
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

                              <GlobalSearchModal
                                isOpen={searchModalOpen}
                                onClose={() => setSearchModalOpen(false)}
                                initialQuery={homeSearchTerm}
                              />
                            </div>
                            );
}
