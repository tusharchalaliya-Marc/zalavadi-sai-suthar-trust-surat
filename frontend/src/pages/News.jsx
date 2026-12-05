import React, { useState, useEffect } from 'react';
import {
  Newspaper,
  Calendar,
  User,
  AlertCircle,
  Eye,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  Filter
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export default function News() {
  const { t, isGujarati } = useLanguage();

  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const fetchNews = () => {
    setLoading(true);
    api.get('/news', { category: selectedCategory })
      .then(res => {
        if (res.success && res.news) {
          setNewsList(res.news);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchNews();
  }, [selectedCategory]);

  const categories = [
    { id: '', label: isGujarati ? 'બધા સમાચાર' : 'All Updates' },
    { id: 'notice', label: isGujarati ? 'મહત્વપૂર્ણ નોટિસ' : 'Circulars & Notices' },
    { id: 'celebration', label: isGujarati ? 'વિશેષ ગૌરવ & ઉત્સવ' : 'Celebrations' },
    { id: 'besnu', label: isGujarati ? 'શ્રદ્ધાંજલિ / સાદડી' : 'Obituaries (Besnu)' },
    { id: 'general', label: isGujarati ? 'સામાન્ય સમાજ સમાચાર' : 'General' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-subtle pb-6">
        <div>
          <span className="px-3 py-1 rounded bg-sand-tint text-primary text-xs font-bold uppercase tracking-wider border border-outline">
            {t('news')}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary mt-2">
            {isGujarati ? 'સમાચાર, પરિપત્રો અને શોક સંદેશ' : 'News, Circulars & Announcements'}
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            {isGujarati ? 'સમાજની નવીનતમ માહિતી, પરિપત્રો અને બેસણાંની વિગત' : 'Official society circulars, announcements, and condolences.'}
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-4 min-h-[44px] rounded text-label-md font-semibold transition ${
              selectedCategory === c.id
                ? 'bg-primary text-on-primary'
                : 'bg-surface text-on-surface-muted hover:bg-sand-tint hover:text-primary border border-outline'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* News Grid */}
      {loading ? (
        <div className="text-center py-20 text-on-surface-muted font-medium">{t('loading')}</div>
      ) : newsList.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded border border-outline">
          <Newspaper className="w-12 h-12 text-outline mx-auto mb-2" />
          <p className="text-sm font-bold text-primary">{isGujarati ? 'કોઈ સમાચાર મળ્યા નથી' : 'No news found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.map(item => (
            <div
              key={item._id}
              className={`rounded border p-6 hover-lift flex flex-col justify-between space-y-4 ${
                item.category === 'besnu' ? 'border-outline bg-besnu-surface' : 'bg-surface border-outline'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                      item.category === 'besnu'
                        ? 'bg-surface-container text-primary border border-outline'
                        : item.category === 'notice'
                        ? 'bg-sand-tint text-primary border border-outline'
                        : 'bg-success-container text-success'
                    }`}
                  >
                    {item.category === 'besnu' ? 'શ્રદ્ધાંજલિ / સાદડી' : item.category}
                  </span>

                  <span className="text-[11px] text-on-surface-muted font-medium">{item.publishDate}</span>
                </div>

                {item.image && (
                  <div className="h-44 rounded overflow-hidden border border-outline-subtle">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}

                <h3 className="font-headline font-bold text-lg text-primary leading-snug">
                  {isGujarati ? item.titleGujarati : item.titleEnglish}
                </h3>

                <p className="text-sm text-on-surface-muted leading-relaxed line-clamp-3">
                  {isGujarati ? item.contentGujarati : item.contentEnglish}
                </p>

                {item.besnuDetails?.deceasedName && (
                  <div className="p-3 rounded bg-surface border border-outline-subtle text-xs text-on-surface space-y-1">
                    <p className="font-bold text-primary">બેસણું: {item.besnuDetails.besnuDate} ({item.besnuDetails.besnuTime})</p>
                    <p className="text-[11px] text-on-surface-muted">{item.besnuDetails.besnuVenue}</p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 truncate">{item.author}</span>
                <button
                  onClick={() => setSelectedArticle(item)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-navy-950 hover:text-gold-400 text-slate-700 font-bold text-xs transition"
                >
                  {isGujarati ? 'સંપૂર્ણ વાંચો' : 'Read Full'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-elevated">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 uppercase">
                  {selectedArticle.category}
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">
                  {isGujarati ? selectedArticle.titleGujarati : selectedArticle.titleEnglish}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{selectedArticle.publishDate} • {selectedArticle.author}</p>
              </div>
              <button onClick={() => setSelectedArticle(null)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            {selectedArticle.image && (
              <div className="h-60 rounded-2xl overflow-hidden shadow-sm">
                <img src={selectedArticle.image} alt="" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {isGujarati ? selectedArticle.contentGujarati : selectedArticle.contentEnglish}
            </div>

            {selectedArticle.besnuDetails?.deceasedName && (
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-2 text-slate-800">
                <h4 className="font-bold text-sm text-amber-950">શ્રદ્ધાંજલિ / સાદડી વિગત</h4>
                <p><strong>સ્વર્ગસ્થ:</strong> {selectedArticle.besnuDetails.deceasedName} (ઉં.વ. {selectedArticle.besnuDetails.age})</p>
                <p><strong>ગામ:</strong> {selectedArticle.besnuDetails.nativeVillage}</p>
                <p><strong>બેસણું તારીખ & સમય:</strong> {selectedArticle.besnuDetails.besnuDate} ({selectedArticle.besnuDetails.besnuTime})</p>
                <p><strong>સ્થળ:</strong> {selectedArticle.besnuDetails.besnuVenue}</p>
                {selectedArticle.besnuDetails.familyMembersNames && (
                  <p><strong>શોકગ્રસ્ત પરિવાર:</strong> {selectedArticle.besnuDetails.familyMembersNames}</p>
                )}
                {selectedArticle.besnuDetails.condolencePhone && (
                  <p><strong>ટેલિફોનિક શોક સંદેશ:</strong> {selectedArticle.besnuDetails.condolencePhone}</p>
                )}
              </div>
            )}

            <button
              onClick={() => setSelectedArticle(null)}
              className="w-full py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition"
            >
              બંધ કરો
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
