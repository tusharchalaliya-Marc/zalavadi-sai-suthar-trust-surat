import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck, Users, Award } from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { getMemberAvatar } from '../utils/avatar';

export default function Committee() {
  const { t, isGujarati } = useLanguage();
  const [members, setMembers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/committee')
      .then(res => {
        if (res.success && res.committee) {
          setMembers(res.committee);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { id: 'all', nameGujarati: 'સમગ્ર સમિતિ', nameEnglish: 'All Members' },
    { id: 'executive', nameGujarati: 'કારોબારી હોદ્દેદારો', nameEnglish: 'Executive' },
    { id: 'trustee', nameGujarati: 'ટ્રસ્ટી મંડળ', nameEnglish: 'Trustees' },
    { id: 'youth_wing', nameGujarati: 'યુવા પાંખ', nameEnglish: 'Youth Wing' },
    { id: 'women_wing', nameGujarati: 'મહિલા પાંખ', nameEnglish: 'Women Wing' },
    { id: 'advisory', nameGujarati: 'માર્ગદર્શક સલાહકાર', nameEnglish: 'Advisors' },
  ];

  const filteredMembers = selectedCategory === 'all'
    ? members
    : members.filter(m => m.roleCategory === selectedCategory);

  return (
    <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section-sm sm:py-section-lg space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block px-gutter-md py-gutter-xs rounded-full bg-sand-tint text-on-sand-tint border border-outline font-label text-label-sm uppercase tracking-wider">
          {t('committee')}
        </span>
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary">
          {isGujarati ? 'સમાજ કારોબારી સમિતિ અને ટ્રસ્ટી મંડળ' : 'Executive Committee & Board of Trustees'}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          {isGujarati
            ? 'સમાજ સેવા, સંગઠન અને સુવહીવટ માટે સમર્પિત આગેવાનો'
            : 'Dedicated leaders and office bearers serving the community with transparency and integrity.'}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`min-h-[44px] px-gutter-md rounded-full font-label text-label-md transition-colors duration-state-change ${
              selectedCategory === cat.id
                ? 'bg-primary text-on-primary'
                : 'bg-surface text-on-surface hover:bg-sand-tint border border-outline'
            }`}
          >
            {isGujarati ? cat.nameGujarati : cat.nameEnglish}
          </button>
        ))}
      </div>

      {/* Grid of Committee Members */}
      {loading ? (
        <div className="text-center py-20 text-on-surface-muted font-body text-body-md">{t('loading')}</div>
      ) : filteredMembers.length === 0 ? (
        <div className="bg-surface border border-outline rounded p-gutter-xl text-center text-on-surface-muted font-body text-body-md">
          {isGujarati ? 'કારોબારી સમિતિની વિગતો ટૂંક સમયમાં અપડેટ કરવામાં આવશે.' : t('noData')}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {filteredMembers.map(member => (
            <div
              key={member._id}
              className="bg-surface rounded border border-outline hover:border-primary p-gutter-lg flex flex-col justify-between space-y-5 text-center relative overflow-hidden transition-colors"
            >
              {/* Designation Ribbon */}
              <div className="bg-primary text-sand py-1.5 px-4 font-label text-label-sm uppercase tracking-wider rounded">
                {isGujarati ? member.designationGujarati : member.designationEnglish}
              </div>

              {/* Photo & Identity */}
              <div className="space-y-4">
                <div className="relative inline-block mx-auto">
                  <img
                    src={getMemberAvatar(member)}
                    alt={member.nameGujarati}
                    className="w-32 h-32 rounded object-cover border border-outline mx-auto"
                  />
                </div>

                <div>
                  <h3 className="font-headline text-title-lg text-primary">
                    {isGujarati ? member.nameGujarati : member.nameEnglish}
                  </h3>
                  {isGujarati && (
                    <p className="font-label text-label-sm text-on-surface-muted mt-0.5">{member.nameEnglish}</p>
                  )}
                  <p className="font-label text-label-sm text-secondary mt-1 flex items-center justify-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{member.village || 'ગુજરાત'}</span>
                  </p>
                </div>
              </div>

              {/* Term & Contacts */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <p className="text-[11px] text-slate-400 font-medium">
                  {isGujarati ? 'કાર્યકાળ:' : 'Term:'} <strong className="text-slate-600">{member.term || '2024 - 2027'}</strong>
                </p>

                <div className="flex items-center justify-center gap-3">
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-navy-950 hover:text-gold-400 transition"
                      title="Call"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}

                  {member.phone && (
                    <a
                      href={`https://wa.me/${member.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition"
                      title="WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-navy-950 hover:text-gold-400 transition"
                      title="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
