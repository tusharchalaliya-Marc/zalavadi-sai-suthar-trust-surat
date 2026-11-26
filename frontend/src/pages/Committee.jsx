import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck, Users, Award } from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1.5 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
          {t('committee')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950">
          {isGujarati ? 'સમાજ કારોબારી સમિતિ અને ટ્રસ્ટી મંડળ' : 'Executive Committee & Board of Trustees'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {isGujarati
            ? 'સમાજ સેવા, સંગઠન અને સુવહીવટ માટે સમર્પિત આગેવાનો (સત્ર: ૨૦૨૪-૨૦૨૭)'
            : 'Dedicated leaders and office bearers serving the community with transparency and integrity.'}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              selectedCategory === cat.id
                ? 'bg-navy-950 text-gold-400 shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {isGujarati ? cat.nameGujarati : cat.nameEnglish}
          </button>
        ))}
      </div>

      {/* Grid of Committee Members */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-medium">{t('loading')}</div>
      ) : filteredMembers.length === 0 ? (
        <div className="text-center py-20 text-slate-500 font-medium">{t('noData')}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {filteredMembers.map(member => (
            <div
              key={member._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card hover-lift flex flex-col justify-between space-y-5 text-center relative overflow-hidden"
            >
              {/* Designation Ribbon */}
              <div className="absolute top-0 right-0 left-0 bg-gradient-to-r from-navy-950 to-navy-900 text-gold-400 py-1.5 px-4 text-xs font-bold uppercase tracking-wider shadow-sm">
                {isGujarati ? member.designationGujarati : member.designationEnglish}
              </div>

              {/* Photo & Identity */}
              <div className="pt-6 space-y-4">
                <div className="relative inline-block mx-auto">
                  <img
                    src={member.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'}
                    alt={member.nameGujarati}
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl object-cover shadow-md border-4 border-gold-400 mx-auto"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-navy-950">
                    {isGujarati ? member.nameGujarati : member.nameEnglish}
                  </h3>
                  {isGujarati && (
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{member.nameEnglish}</p>
                  )}
                  <p className="text-xs text-gold-600 font-semibold mt-1 flex items-center justify-center gap-1">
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
