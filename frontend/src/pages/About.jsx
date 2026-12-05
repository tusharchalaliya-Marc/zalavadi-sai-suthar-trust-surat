import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Target,
  Compass,
  FileText,
  ShieldCheck,
  Award,
  CheckCircle,
  Download,
  Users,
  ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t, isGujarati } = useLanguage();
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.get('/settings').then(res => {
      if (res.success && res.settings) {
        setSettings(res.settings);
      }
    });
  }, []);

  return (
    <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section-sm sm:py-section-lg space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block px-gutter-md py-gutter-xs rounded-full bg-sand-tint text-on-sand-tint border border-outline font-label text-label-sm uppercase tracking-wider">
          {t('about')}
        </span>
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary">
          {isGujarati ? 'સમાજનો ઇતિહાસ, ધ્યેય અને બંધારણ' : 'Society History, Mission & Constitution'}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          {isGujarati
            ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરતની ગૌરવશાળી યાત્રા અને મૂલ્યો'
            : 'The inspiring journey, vision, and core foundation of Zalavadi Sai Suthar Charitable Trust Surat.'}
        </p>
      </div>

      {/* 1. History & Origin Card */}
      <div className="bg-surface rounded p-gutter-lg sm:p-gutter-xl border border-outline grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 font-label text-label-sm text-secondary uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>{isGujarati ? 'સ્થાપના અને ઇતિહાસ' : 'Heritage & History'}</span>
          </div>
          <h2 className="font-headline text-headline-md text-primary">
            {isGujarati ? 'સૌહાર્દ અને સેવાના વર્ષો' : 'Decades of Community Excellence'}
          </h2>
          <p className="font-body text-body-md text-on-surface leading-relaxed">
            {settings?.historyGujarati ||
              'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરતની સ્થાપના જ્ઞાતિના વડીલો, શ્રેષ્ઠીઓ અને સેવાભાવી અગ્રણીઓના માર્ગદર્શન હેઠળ ઝાલાવાડ તથા સર્વત્ર વસતા સાઈ સુથાર પરિવારોને સંગઠિત કરવા, પરસ્પર સહયોગ વધારવા અને સમાજ ઉત્થાનના પવિત્ર ઉદ્દેશ્યથી કરવામાં આવી છે.'}
          </p>
          <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
            {isGujarati
              ? 'આજે સમાજ ભવનમાં અધ્યતન ઓડિટોરિયમ, ડિજિટલ સ્ટુડન્ટ લાયબ્રેરી, મેડિકલ સહાય સેન્ટર અને વરિષ્ઠ નાગરિક કેન્દ્ર કાર્યરત છે.'
              : 'Today, the Samaj Bhavan houses a modern auditorium, student library, medical diagnostic support, and a vibrant youth wing.'}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded overflow-hidden border border-outline">
            <img
              src="/pictures/samaj-14.jpeg"
              alt="ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </div>

      {/* 2. Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {/* Mission */}
        <div className="bg-primary text-on-primary rounded p-gutter-lg sm:p-gutter-xl space-y-4 border border-outline">
          <div className="w-12 h-12 rounded bg-secondary text-sand border border-outline/40 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-title-lg text-on-primary">
            {isGujarati ? 'અમારું ધ્યેય (Mission)' : 'Our Mission'}
          </h3>
          <p className="font-body text-body-md text-on-primary/90 leading-relaxed">
            {settings?.missionGujarati ||
              'સમાજના દરેક પરિવાર સુધી શિક્ષણ, સ્વાસ્થ્ય અને સામાજિક કલ્યાણની યોજનાઓ પહોંચાડવી. આધુનિક ટેકનોલોજીના માધ્યમથી સમાજને પારદર્શક અને ગતિશીલ બનાવવો.'}
          </p>
        </div>

        {/* Vision */}
        <div className="bg-sand-tint rounded p-gutter-lg sm:p-gutter-xl space-y-4 border border-outline">
          <div className="w-12 h-12 rounded bg-primary text-sand flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-headline text-title-lg text-primary">
            {isGujarati ? 'આપણું વિઝન (Vision)' : 'Our Vision'}
          </h3>
          <p className="font-body text-body-md text-on-surface leading-relaxed">
            {settings?.visionGujarati ||
              'એક આદર્શ, સુશિક્ષિત, સંસ્કારી, આત્મનિર્ભર અને સાંસ્કૃતિક મૂલ્યો ધરાવતા ગ્લોબલ સમાજનું નિર્માણ કરવું.'}
          </p>
        </div>
      </div>

      {/* 3. Rules & Code of Conduct */}
      <div className="bg-surface rounded p-gutter-lg sm:p-gutter-xl border border-outline space-y-6">
        <div className="flex items-center gap-2 font-label text-label-sm text-secondary uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>{isGujarati ? 'સમાજનું બંધારણ અને નિયમાવલી' : 'Rules & Regulations'}</span>
        </div>

        <h2 className="font-headline text-headline-md text-primary">
          {isGujarati ? 'આદર્શ આચારસંહિતા અને માર્ગદર્શિકા' : 'Community Code of Conduct'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(settings?.rulesGujarati && settings.rulesGujarati.length > 0
            ? settings.rulesGujarati
            : [
                'સમાજના તમામ સભ્યોએ એકબીજા પ્રત્યે ભાઈચારો અને આદર જાળવવો.',
                'સમાજની વાર્ષિક સાધારણ સભામાં શક્ય તેટલી હાજરી આપવી.',
                'સમાજ ભવન અને મિલકતનું જતન કરવું અને નિયમોનું પાલન કરવું.',
                'વિદ્યાર્થીઓને પ્રોત્સાહન આપવું અને જરૂરિયાતમંદ પરિવારોને મદદ કરવી.',
                'લગ્ન પ્રસંગોમાં સાદગી રાખવી અને ખોટા ખર્ચા અટકાવવા.',
                'સમાજના આધ્યાત્મિક અને રાષ્ટ્રીય ઉત્સવોમાં ઉત્સાહપૂર્વક ભાગ લેવો.'
              ]
          ).map((rule, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-slate-700 leading-relaxed">{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Official Circulars & Downloadable Forms */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-navy-950">
              {isGujarati ? 'મહત્વપૂર્ણ દસ્તાવેજો અને ફોર્મ્સ' : 'Important Documents & Forms'}
            </h3>
            <p className="text-xs text-slate-500">
              {isGujarati ? 'પીડીએફ ફોર્મેટમાં ડાઉનલોડ કરવા માટે ઉપલબ્ધ' : 'Official forms available for download'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl border border-slate-200 hover:border-gold-400 bg-slate-50/50 flex items-center justify-between transition group">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-gold-600" />
              <div>
                <p className="text-sm font-bold text-navy-950">સમાજ બંધારણ ૨૦૨૬</p>
                <p className="text-[11px] text-slate-500">PDF • 1.4 MB</p>
              </div>
            </div>
            <a
              href="#download"
              onClick={(e) => { e.preventDefault(); alert('Constitution Document PDF Downloaded!'); }}
              className="p-2 rounded-xl text-slate-500 hover:text-navy-950 hover:bg-white transition"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 hover:border-gold-400 bg-slate-50/50 flex items-center justify-between transition group">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-gold-600" />
              <div>
                <p className="text-sm font-bold text-navy-950">શિક્ષણ સહાય ફોર્મ</p>
                <p className="text-[11px] text-slate-500">PDF • 850 KB</p>
              </div>
            </div>
            <a
              href="#download"
              onClick={(e) => { e.preventDefault(); alert('Scholarship Application Form Downloaded!'); }}
              className="p-2 rounded-xl text-slate-500 hover:text-navy-950 hover:bg-white transition"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 hover:border-gold-400 bg-slate-50/50 flex items-center justify-between transition group">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-gold-600" />
              <div>
                <p className="text-sm font-bold text-navy-950">સભ્ય નોંધણી અરજી</p>
                <p className="text-[11px] text-slate-500">PDF • 620 KB</p>
              </div>
            </div>
            <a
              href="#download"
              onClick={(e) => { e.preventDefault(); alert('Membership Offline Form Downloaded!'); }}
              className="p-2 rounded-xl text-slate-500 hover:text-navy-950 hover:bg-white transition"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Committee Link CTA */}
      <div className="text-center pt-4">
        <Link
          to="/committee"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-navy-950 text-gold-400 hover:bg-navy-900 transition shadow-card"
        >
          <Users className="w-5 h-5" />
          <span>{isGujarati ? 'કારોબારી સમિતિના હોદ્દેદારો જુઓ' : 'View Executive Committee Members'}</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
