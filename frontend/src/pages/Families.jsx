import React, { useState, useEffect } from 'react';
import {
  Home,
  Users,
  Search,
  MapPin,
  Phone,
  Eye,
  ChevronRight,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Families() {
  const { t, isGujarati } = useLanguage();
  const { isAuthenticated } = useAuth();

  const [families, setFamilies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [village, setVillage] = useState('');
  const [selectedFamily, setSelectedFamily] = useState(null);

  const fetchFamilies = () => {
    setLoading(true);
    api.get('/families', { search, village })
      .then(res => {
        if (res.success && res.families) {
          setFamilies(res.families);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFamilies();
  }, [village]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchFamilies();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
            {t('directory')}
          </span>
          <h1 className="text-3xl font-extrabold text-navy-950 mt-1">
            {isGujarati ? 'પરિવાર ડિરેક્ટરી (Family Directory)' : 'Family Directory'}
          </h1>
          <p className="text-sm text-slate-500">
            {isGujarati ? 'સમાજના પરિવાર વૃક્ષ અને મોભીઓની યાદી' : 'Community families and registered households'}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isGujarati ? 'પરિવારનું નામ, મોભીનું નામ અથવા ગામ...' : 'Family name, head, village...'}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto py-2 px-5 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition flex items-center justify-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{t('search')}</span>
          </button>
        </form>
      </div>

      {/* Families Grid */}
      {loading ? (
        <div className="text-center py-24 text-slate-500 font-medium">{t('loading')}</div>
      ) : families.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-soft">
          <Home className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <h3 className="text-lg font-bold text-navy-950">{isGujarati ? 'કોઈ પરિવાર મળ્યો નથી' : 'No Families Found'}</h3>
          <p className="text-xs text-slate-500 mt-1">{isGujarati ? 'શોધ શબ્દ બદલીને ફરી તપાસો.' : 'Try a different search query.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {families.map(family => (
            <div
              key={family._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card hover-lift flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-gold-100 text-gold-900">
                    {family.familyCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 bg-navy-50 px-2.5 py-0.5 rounded-full">
                    <Users className="w-3.5 h-3.5" />
                    <span>{family.totalMembers || (family.members && family.members.length) || 1} સભ્યો</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-navy-950">
                    {isGujarati ? family.familyNameGujarati : family.familyNameEnglish}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isGujarati ? 'પરિવારના મોભી:' : 'Family Head:'}{' '}
                    <strong className="text-slate-800">{family.headName}</strong>
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span>{family.nativeVillage} • {family.currentCity}</span>
                  </div>

                  {family.contactPhone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono">{family.contactPhone}</span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedFamily(family)}
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-navy-950 hover:text-gold-400 text-slate-700 font-bold text-xs transition flex items-center justify-center gap-1.5 border border-slate-200"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isGujarati ? 'પરિવાર સભ્યોની વિગત જુઓ' : 'View Family Tree'}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Family Details Modal with Member Breakdown */}
      {selectedFamily && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-elevated animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-gold-100 text-gold-900">
                  {selectedFamily.familyCode}
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">
                  {selectedFamily.familyNameGujarati}
                </h3>
                <p className="text-xs text-slate-500">{selectedFamily.familyNameEnglish}</p>
                <p className="text-xs text-gold-600 font-semibold mt-1">
                  {selectedFamily.nativeVillage} • {selectedFamily.currentCity}
                </p>
              </div>

              <button
                onClick={() => setSelectedFamily(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition"
              >
                ✕
              </button>
            </div>

            {/* Family Members Table / List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-gold-600" />
                <span>{isGujarati ? 'પરિવારના સભ્યોની યાદી' : 'Family Members'}</span>
              </h4>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {(selectedFamily.members || []).map((m, idx) => (
                  <div key={idx} className="p-3.5 bg-white hover:bg-slate-50 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{m.nameGujarati || m.name}</p>
                      <p className="text-[11px] text-slate-500">{m.profession || 'વ્યવસાય દર્શાવેલ નથી'}</p>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-1 rounded-full bg-navy-50 text-navy-900 font-semibold text-[11px]">
                        {m.relationship}
                      </span>
                      {m.age && <p className="text-[11px] text-slate-400 mt-1">ઉંમર: {m.age} વર્ષ</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Contact */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <p>
                <strong className="text-slate-800">સરનામું:</strong> {selectedFamily.address || `${selectedFamily.currentCity}, Gujarat`}
              </p>
              {selectedFamily.contactPhone && (
                <p>
                  <strong className="text-slate-800">સંપર્ક:</strong> <span className="font-mono">{selectedFamily.contactPhone}</span>
                </p>
              )}
            </div>

            <button
              onClick={() => setSelectedFamily(null)}
              className="w-full py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm hover:bg-navy-900 transition"
            >
              {isGujarati ? 'બંધ કરો' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
