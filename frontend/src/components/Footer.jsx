import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Heart, ExternalLink, ShieldCheck, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, isGujarati } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-4 border-gold-500 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Samaj Intro & Trust Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center font-bold text-xl font-serif">
                ॐ
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત' : 'Zalavadi Sai Suthar Charitable Trust Surat'}
                </h3>
                <p className="text-xs text-gold-400 font-medium">સંગઠન એ જ શક્તિ</p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4 pb-1 border-b border-navy-800">
              {isGujarati ? 'ઝડપી લિંક્સ (Quick Links)' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('history')}
                </Link>
              </li>
              <li>
                <Link to="/committee" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('committee')}
                </Link>
              </li>
              <li>
                <Link to="/members" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('members')}
                </Link>
              </li>
              <li>
                <Link to="/families" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('families')}
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('education')}
                </Link>
              </li>
              <li>
                <Link to="/business" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('business')}
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('events')}
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-gold-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold-500" />
                  {t('news')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Donation & Bank Account Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4 pb-1 border-b border-navy-800">
              {isGujarati ? 'દાન અને બેંક વિગત (Donations)' : 'Donation Details'}
            </h4>
            <div className="bg-navy-900/80 p-3.5 rounded-xl border border-navy-800 text-xs space-y-2">
              <p className="font-semibold text-white">ZALAVADI SAI SUTHAR CHARITABLE TRUST SURAT</p>
              <p><span className="text-slate-400">બેંક:</span> State Bank of India</p>
              <p><span className="text-slate-400">ખાતા નં:</span> 50200084729184</p>
              <p><span className="text-slate-400">IFSC:</span> SBIN0001234</p>
              <p><span className="text-slate-400">UPI ID:</span> <span className="text-gold-400 font-mono">zalawadisuthartrust@sbi</span></p>

              <div className="pt-2 border-t border-navy-800 flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-medium">80G કરમુક્તિ માન્ય</span>
                <Link
                  to="/donations"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gold-500 text-navy-950 font-bold hover:bg-gold-400 transition text-[11px]"
                >
                  <Heart className="w-3 h-3 text-red-600 fill-red-600" />
                  {t('donateNow')}
                </Link>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Office Bhavan */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4 pb-1 border-b border-navy-800">
              {isGujarati ? 'સમાજ કાર્યાલય & સંપર્ક' : 'Office & Contact'}
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>
                {isGujarati
                  ? 'ઝાલાવાડી સાઈ સુથાર સમાજ ભવન, સુરત, ગુજરાત.'
                  : 'Zalavadi Sai Suthar Samaj Bhavan, Surat, Gujarat, India.'}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="tel:+919825012345" className="hover:text-gold-400 transition">+91 98250 12345</a>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="mailto:contact@zalawadisuthartrust.org" className="hover:text-gold-400 transition">contact@zalawadisuthartrust.org</a>
            </div>

            <div className="pt-2">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 underline"
              >
                <span>{isGujarati ? 'ગૂગલ મેપ પર લોકેશન જુઓ' : 'View Location on Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Designer */}
        <div className="pt-6 border-t border-navy-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત. સર્વ હક સુરક્ષિત.' : 'Zalavadi Sai Suthar Charitable Trust Surat. All Rights Reserved.'}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-slate-400">
            <Link to="/about" className="hover:text-gold-400">{isGujarati ? 'બંધારણ અને નિયમો' : 'Constitution'}</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-gold-400">{isGujarati ? 'સહાયતા & રજૂઆત' : 'Help & Grievance'}</Link>
            <span>•</span>
            <span className="text-gold-500 font-semibold">{isGujarati ? 'જય શ્રી કૃષ્ણ' : 'Jai Shree Krishna'} 🙏</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
