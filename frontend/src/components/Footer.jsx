import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, PhoneCall, Mail, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, isGujarati } = useLanguage();

  return (
    <footer className="bg-primary text-on-primary border-t border-outline mt-auto">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        {/* 1. Trust Info */}
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-11 h-11 rounded-xl bg-white border border-outline/60 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="/logo.jpg"
                alt="ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ લોગો"
                className="w-full h-full object-contain"
              />
            </span>
            <div>
              <h3 className="font-headline text-title-md text-on-primary leading-snug">
                {isGujarati
                  ? 'ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત'
                  : 'Zalavadi Sai Suthar Charitable Trust Surat'}
              </h3>
              <p className="font-label text-label-sm text-sand">
                {isGujarati ? 'સંગઠન • શિક્ષણ • સેવા' : 'Unity • Education • Service'}
              </p>
            </div>
          </div>
          <p className="font-body text-body-md text-on-primary/85">
            {isGujarati
              ? 'જાહેર ચેરીટેબલ ટ્રસ્ટ. જ્ઞાતિની એકતા, શિક્ષણ અને સેવાકીય કાર્યો માટે સમર્પિત.'
              : 'Public Charitable Trust dedicated to community unity, education, and welfare.'}
          </p>
        </div>

        {/* 2. Quick Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-sand">
            {isGujarati ? 'ઝડપી લિંક્સ' : 'Quick Links'}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
            <li>
              <Link to="/about" className="hover:text-sand transition-colors duration-state-change">
                {t('history')}
              </Link>
            </li>
            <li>
              <Link to="/committee" className="hover:text-sand transition-colors duration-state-change">
                {t('committee')}
              </Link>
            </li>
            <li>
              <Link to="/members" className="hover:text-sand transition-colors duration-state-change">
                {t('members')}
              </Link>
            </li>
            <li>
              <Link to="/families" className="hover:text-sand transition-colors duration-state-change">
                {t('families')}
              </Link>
            </li>
            <li>
              <Link to="/education" className="hover:text-sand transition-colors duration-state-change">
                {t('education')}
              </Link>
            </li>
          </ul>
        </div>

        {/* 3. Bank & UPI Details */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-sand">
            {isGujarati ? 'બેંક અને UPI વિગત' : 'Bank & UPI Details'}
          </h3>
          <div className="bg-secondary/60 border border-outline/30 rounded p-gutter-md space-y-1.5 font-body text-label-md">
            <p className="font-semibold text-on-primary">
              ZALAVADI SAI SUTHAR CHARITABLE TRUST SURAT
            </p>
            <p className="text-on-primary/85">State Bank of India</p>
            <p className="text-on-primary/85 tabular-nums">A/C: 50200084729184 • IFSC: SBIN0001234</p>
            <p className="text-sand font-mono text-label-sm">UPI: zalawadisuthartrust@sbi</p>
            <div className="pt-2">
              <Link
                to="/donations"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-sand text-on-sand hover:bg-surface font-label text-label-sm transition-colors duration-state-change"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>{t('donateNow')}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Office Contact & Map */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-sand">
            {isGujarati ? 'કાર્યાલય અને સંપર્ક' : 'Office Contact & Map'}
          </h3>
          <p className="font-body text-body-md text-on-primary/90">
            {isGujarati
              ? 'ઝાલાવાડી સઈ સુથાર સમાજ ભવન, સુરત, ગુજરાત.'
              : 'Zalavadi Sai Suthar Samaj Bhavan, Surat, Gujarat, India.'}
          </p>
          <a
            href="tel:+919825012345"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-sand hover:text-on-primary tabular-nums"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>+91 98250 12345</span>
          </a>
          <a
            href="mailto:contact@zalawadisuthartrust.org"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-sand hover:text-on-primary break-all"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>contact@zalawadisuthartrust.org</span>
          </a>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-gutter-xs text-sand hover:text-on-primary font-label text-label-md mt-gutter-xs"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{isGujarati ? 'ગૂગલ મેપ પર જુઓ' : 'Open Bhavan Map'}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-outline/25 py-gutter-md">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-label-sm font-label text-on-primary/80 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()}{' '}
            {isGujarati
              ? 'ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત. સર્વ હક સુરક્ષિત.'
              : 'Zalavadi Sai Suthar Charitable Trust Surat. All rights reserved.'}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <Link to="/about" className="hover:text-sand">
              {isGujarati ? 'બંધારણ અને નિયમો' : 'Constitution'}
            </Link>
            <Link to="/contact" className="hover:text-sand">
              {isGujarati ? 'સહાયતા & રજૂઆત' : 'Help & Grievance'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
