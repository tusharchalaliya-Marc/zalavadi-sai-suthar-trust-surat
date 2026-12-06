import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Users, Home, Briefcase, Calendar, Newspaper, Award, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { getMemberAvatar } from '../utils/avatar';

export default function GlobalSearchModal({ isOpen, onClose, initialQuery = '' }) {
  const [searchTerm, setSearchTerm] = useState(initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { t, isGujarati } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      if (initialQuery) {
        setSearchTerm(initialQuery);
      }
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
      setResults(null);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get('/search', { q: searchTerm });
        if (res.success) {
          setResults(res.results);
        }
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  if (!isOpen) return null;

  const handleSelect = (link) => {
    onClose();
    navigate(link);
  };

  const searchPills = [
    { id: 'all', label: isGujarati ? 'બધું' : 'All', icon: Search },
    { id: 'members', label: isGujarati ? 'સભ્યો' : 'Members', icon: Users },
    { id: 'families', label: isGujarati ? 'પરિવારો' : 'Families', icon: Home },
    { id: 'businesses', label: isGujarati ? 'વેપાર' : 'Business', icon: Briefcase },
    { id: 'events', label: isGujarati ? 'કાર્યક્રમો' : 'Events', icon: Calendar },
  ];

  const showSection = (key) => selectedCategory === 'all' || selectedCategory === key;

  const hasResults = results && (
    (showSection('members') && results.members.length > 0) ||
    (showSection('families') && results.families.length > 0) ||
    (showSection('businesses') && results.businesses.length > 0) ||
    (showSection('events') && results.events.length > 0) ||
    (selectedCategory === 'all' && results.news.length > 0) ||
    (selectedCategory === 'all' && results.achievements.length > 0)
  );

  return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-primary/45 backdrop-blur-md flex items-start justify-center p-4 sm:p-6 md:p-16">
          <div className="relative w-full max-w-2xl liquid-glass rounded-2xl border border-primary/40 overflow-hidden animate-modal-in">
            {/* Category Pills + Search Input Bar */}
            <div className="p-gutter-md border-b border-outline bg-sand-tint/75 backdrop-blur-sm space-y-3">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Search Category">
                {searchPills.map((pill) => {
                  const Icon = pill.icon;
                  const isSelected = selectedCategory === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setSelectedCategory(pill.id)}
                      className={`min-h-[36px] px-3 rounded-full font-label text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        isSelected
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface/90 text-on-surface border border-outline hover:border-primary'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-sand' : 'text-secondary'}`} aria-hidden="true" />
                      <span>{pill.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center bg-surface rounded-xl border border-outline px-3">
                <Search className="w-5 h-5 text-secondary shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isGujarati ? "સભ્ય, પરિવાર, ગામ, વ્યવસાય કે સમાચાર શોધો..." : "Search members, families, village, business, events..."}
                  className="w-full min-h-[46px] px-3 bg-transparent border-none text-on-surface text-body-md placeholder-on-surface-muted focus:outline-none focus:ring-0"
                />
                {loading && <Loader2 className="w-5 h-5 text-secondary animate-spin shrink-0 mr-2" />}
                <button
                  onClick={onClose}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-on-surface-muted hover:text-primary hover:bg-sand-tint transition-colors"
                  aria-label="Close Search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

              {/* Results Area */}
              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
                {!searchTerm.trim() && (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    <p className="font-medium text-slate-600 mb-1">
                      {isGujarati ? 'સમાજ પોર્ટલ વૈશ્વિક શોધ (Global Search)' : 'Global Community Search'}
                    </p>
                    <p>{isGujarati ? 'ગુજરાતી અથવા અંગ્રેજીમાં કોઈપણ કીવર્ડ ટાઈપ કરો.' : 'Type any name, village, occupation, or keyword in Gujarati or English.'}</p>
                  </div>
                )}

                {searchTerm.trim() && !loading && !hasResults && (
                  <div className="text-center py-8 text-slate-400">
                    <p className="text-base font-semibold text-slate-700">
                      {isGujarati ? 'કોઈ પરિણામ મળ્યા નથી' : 'No results found'}
                    </p>
                    <p className="text-sm mt-1">{isGujarati ? 'બીજો શબ્દ અજમાવો અથવા જોડણી તપાસો.' : 'Try a different keyword or check spelling.'}</p>
                  </div>
                )}

                {/* Members */}
                {showSection('members') && results?.members?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                      <Users className="w-3.5 h-3.5 text-gold-600" />
                      {isGujarati ? 'સભ્યો (Members)' : 'Members'} ({results.members.length})
                    </div>
                    <div className="space-y-1">
                      {results.members.map(m => (
                        <button
                          key={m.id}
                          onClick={() => handleSelect(m.link)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-navy-50 text-left transition group"
                        >
                          <div className="flex items-center gap-3">
                            <img src={getMemberAvatar(m)} alt="" className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                            <div>
                              <div className="font-medium text-slate-900 group-hover:text-navy-900 text-sm">{m.title}</div>
                              <div className="text-xs text-slate-500">{m.subtitle}</div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 opacity-0 group-hover:opacity-100 transition" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Families */}
                {showSection('families') && results?.families?.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                      <Home className="w-3.5 h-3.5 text-gold-600" />
                      {isGujarati ? 'પરિવારો (Families)' : 'Families'} ({results.families.length})
                    </div>
                    <div className="space-y-1">
                      {results.families.map(f => (
                        <button
                          key={f.id}
                          onClick={() => handleSelect(f.link)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-navy-50 text-left transition group"
                        >
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-navy-900 text-sm">{f.title}</div>
                            <div className="text-xs text-slate-500">{f.subtitle}</div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 opacity-0 group-hover:opacity-100 transition" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Businesses */}
                {showSection('businesses') && results?.businesses?.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                      <Briefcase className="w-3.5 h-3.5 text-gold-600" />
                      {isGujarati ? 'વેપાર અને ઉદ્યોગ (Businesses)' : 'Businesses'} ({results.businesses.length})
                    </div>
                    <div className="space-y-1">
                      {results.businesses.map(b => (
                        <button
                          key={b.id}
                          onClick={() => handleSelect(b.link)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-navy-50 text-left transition group"
                        >
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-navy-900 text-sm">{b.title}</div>
                            <div className="text-xs text-slate-500">{b.subtitle}</div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 opacity-0 group-hover:opacity-100 transition" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Events */}
                {showSection('events') && results?.events?.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                      <Calendar className="w-3.5 h-3.5 text-gold-600" />
                      {isGujarati ? 'કાર્યક્રમો (Events)' : 'Events'} ({results.events.length})
                    </div>
                    <div className="space-y-1">
                      {results.events.map(e => (
                        <button
                          key={e.id}
                          onClick={() => handleSelect(e.link)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-navy-50 text-left transition group"
                        >
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-navy-900 text-sm">{e.title}</div>
                            <div className="text-xs text-slate-500">{e.subtitle}</div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 opacity-0 group-hover:opacity-100 transition" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* News */}
                {selectedCategory === 'all' && results?.news?.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                      <Newspaper className="w-3.5 h-3.5 text-gold-600" />
                      {isGujarati ? 'સમાચાર & બેસણું (News & Notices)' : 'News'} ({results.news.length})
                    </div>
                    <div className="space-y-1">
                      {results.news.map(n => (
                        <button
                          key={n.id}
                          onClick={() => handleSelect(n.link)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-navy-50 text-left transition group"
                        >
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-navy-900 text-sm">{n.title}</div>
                            <div className="text-xs text-slate-500">{n.subtitle}</div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-700 opacity-0 group-hover:opacity-100 transition" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-4 py-2.5 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>{isGujarati ? 'Esc દબાવીને બંધ કરો' : 'Press ESC to close'}</span>
                <span>{isGujarati ? 'ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત સર્ચ' : 'Zalavadi Sai Suthar Search Surat'}</span>
              </div>
            </div>
          </div>
          );
}
