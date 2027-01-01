import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMemberAvatar } from '../utils/avatar';
import {
  Users,
  Search,
  Filter,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  Eye,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Phone,
  Lock,
  Plus
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Members() {
  const { t, isGujarati } = useLanguage();
  const { isAuthenticated } = useAuth();

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [village, setVillage] = useState('');
  const [profession, setProfession] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Filter options lists
  const [filterLists, setFilterLists] = useState({
    villages: [],
    professions: [],
    bloodGroups: [],
  });

  // Selected member for modal
  const [selectedMember, setSelectedMember] = useState(null);

  // Load distinct filters
  useEffect(() => {
    api.get('/members/filters')
      .then(res => {
        if (res.success) {
          setFilterLists({
            villages: res.villages || [],
            professions: res.professions || [],
            bloodGroups: res.bloodGroups || [],
          });
        }
      })
      .catch(console.error);
  }, []);

  // Fetch members
  const fetchMembers = (searchQuery = appliedSearch) => {
    setLoading(true);
    api.get('/members', {
      search: searchQuery,
      village,
      profession,
      bloodGroup,
      page,
      limit: 12,
    })
      .then(res => {
        if (res.success) {
          setMembers(res.members || []);
          setTotalPages(res.totalPages || 1);
          setTotalCount(res.total || 0);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMembers(appliedSearch);
  }, [page, village, profession, bloodGroup, appliedSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = search.trim();
    setPage(1);
    setAppliedSearch(trimmed);
  };

  const handleReset = () => {
    setSearch('');
    setAppliedSearch('');
    setVillage('');
    setProfession('');
    setBloodGroup('');
    setPage(1);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-10 space-y-8">
      {/* Top Banner & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-subtle pb-6">
        <div>
          <span className="px-3 py-1 rounded bg-sand-tint text-primary text-xs font-bold uppercase tracking-wider border border-outline">
            {t('directory')}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary mt-2">
            {isGujarati ? 'સભ્ય ડિરેક્ટરી' : 'Member Directory'}
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            {isGujarati
              ? `કુલ નોંધાયેલા સભ્યો: ${totalCount}`
              : `Total Registered Members: ${totalCount}`}
          </p>
        </div>

        <Link
          to="/register"
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded font-bold text-sm bg-primary text-on-primary hover:bg-maroon transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isGujarati ? 'નવી સભ્ય નોંધણી' : 'Register as Member'}</span>
        </Link>
      </div>

      {/* Privacy Notice Banner if not logged in */}
      {!isAuthenticated && (
        <div className="p-4 rounded bg-warning-container border border-outline text-warning flex items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-warning shrink-0" />
            <span>
              {isGujarati
                ? 'સભ્યોના અંગત સંપર્ક નંબર અને સરનામું સુરક્ષિત છે. સંપૂર્ણ સંપર્ક વિગત જોવા માટે સભ્ય તરીકે લૉગિન કરો.'
                : 'Direct phone numbers and addresses are protected for privacy. Log in as a registered member to view full details.'}
            </span>
          </div>
          <Link to="/login" className="font-bold underline shrink-0 text-primary hover:text-maroon">
            {t('login')}
          </Link>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="bg-surface p-5 rounded border border-outline space-y-4">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Keyword Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-on-surface-muted absolute left-3 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isGujarati ? 'નામ, ગામ કે ઈમેલ વડે શોધો...' : 'Name, village, email...'}
              className="w-full pl-9 pr-3 min-h-[44px] text-sm rounded border border-outline bg-background focus:outline-none focus:border-primary"
            />
          </div>

          {/* Village Filter */}
          <div>
            <select
              value={village}
              onChange={(e) => { setVillage(e.target.value); setPage(1); }}
              className="w-full px-3 min-h-[44px] text-sm rounded border border-outline bg-background focus:outline-none focus:border-primary"
            >
              <option value="">{isGujarati ? 'બધા ગામો' : 'All Villages'}</option>
              {filterLists.villages.map((v, i) => (
                <option key={i} value={v}>{v}</option>
              ))}
            </select>
          </div>

          {/* Profession Filter */}
          <div>
            <select
              value={profession}
              onChange={(e) => { setProfession(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500 bg-white"
            >
              <option value="">{isGujarati ? 'બધા વ્યવસાયો' : 'All Professions'}</option>
              {filterLists.professions.map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Blood Group Filter */}
          <div>
            <select
              value={bloodGroup}
              onChange={(e) => { setBloodGroup(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500 bg-white"
            >
              <option value="">{isGujarati ? 'બ્લડ ગ્રૂપ' : 'Blood Group'}</option>
              {filterLists.bloodGroups.map((b, i) => (
                <option key={i} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 py-2 px-3 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition flex items-center justify-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t('search')}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="py-2 px-3 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs hover:bg-slate-200 transition"
            >
              {t('reset')}
            </button>
          </div>
        </form>
      </div>

      {/* Member Cards Grid */}
      {loading ? (
        <div className="text-center py-24 text-slate-500 font-medium">{t('loading')}</div>
      ) : members.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-soft space-y-3">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-navy-950">{isGujarati ? 'કોઈ સભ્ય મળ્યા નથી' : 'No Members Found'}</h3>
          <p className="text-sm text-slate-500">{isGujarati ? 'કૃપા કરી ફિલ્ટર્સ બદલીને ફરીથી શોધો.' : 'Try adjusting your search criteria.'}</p>
          <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-navy-950 text-gold-400 text-xs font-bold">
            {t('reset')}
          </button>
        </div>
      ) : (
        <div className="bg-surface rounded-2xl border border-outline divide-y divide-outline-subtle overflow-hidden">
          {members.map(member => (
            <div
              key={member._id}
              className="p-4 sm:px-6 sm:py-4 hover:bg-sand-tint/45 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Left: Avatar + Name + Email */}
              <div className="flex items-center gap-3.5 min-w-0 md:w-[32%]">
                <img
                  src={getMemberAvatar(member)}
                  alt={member.fullNameGujarati}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-outline shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-headline font-bold text-base text-primary truncate" title={member.fullNameGujarati}>
                    {member.fullNameGujarati}
                  </h3>
                  <p className="text-xs text-on-surface-muted truncate" title={member.fullNameEnglish}>
                    {member.fullNameEnglish}
                  </p>
                  <span className="text-[11px] font-mono text-secondary truncate block mt-0.5" title={member.email}>
                    {member.email}
                  </span>
                </div>
              </div>

              {/* Middle: Village, City, Profession, Education, Blood Group & Gender */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-on-surface-muted flex-1">
                <div className="inline-flex items-center gap-1.5 min-w-[140px]">
                  <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span className="font-semibold text-on-surface">{member.nativeVillage}</span>
                  {member.currentCity && (
                    <>
                      <span>•</span>
                      <span className="truncate">{member.currentCity}</span>
                    </>
                  )}
                </div>

                {member.profession && (
                  <div className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-on-surface-muted shrink-0" />
                    <span>{member.profession}</span>
                  </div>
                )}

                {member.education && (
                  <div className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-on-surface-muted shrink-0" />
                    <span>{member.education}</span>
                  </div>
                )}

                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-error-container text-error">
                  <Heart className="w-3 h-3 fill-current" />
                  <span>{member.bloodGroup || (isGujarati ? 'અજ્ઞાત' : 'Unknown')}</span>
                </span>

                <span className="text-[11px] px-2 py-0.5 rounded bg-surface-container text-primary font-medium border border-outline-subtle">
                  {isGujarati
                    ? (member.gender === 'Female' ? 'સ્ત્રી' : 'પુરુષ')
                    : (member.gender || 'Male')}
                </span>
              </div>

              {/* Right: View Profile Action */}
              <div className="shrink-0">
                <button
                  onClick={() => setSelectedMember(member)}
                  className="w-full md:w-auto min-h-[42px] px-4 rounded-xl bg-surface hover:bg-primary hover:text-on-primary text-primary font-bold text-xs transition-colors flex items-center justify-center gap-1.5 border border-outline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isGujarati ? 'સંપૂર્ણ પ્રોફાઇલ જુઓ' : 'View Full Profile'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-100 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-slate-600 px-3">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-100 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full Profile Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-elevated animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={getMemberAvatar(selectedMember)}
                  alt=""
                  className="w-20 h-20 rounded-2xl object-cover border-4 border-gold-400 shadow-md"
                />
                <div>
                  <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-navy-100 text-navy-800">
                    {selectedMember.email}
                  </span>
                  <h3 className="text-xl font-bold text-navy-950 mt-1">{selectedMember.fullNameGujarati}</h3>
                  <p className="text-xs text-slate-500">{selectedMember.fullNameEnglish}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedMember(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition"
              >
                ✕
              </button>
            </div>

            {/* Profile Field Details Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('village')}</p>
                <p className="font-bold text-navy-950 text-sm mt-0.5">{selectedMember.nativeVillage}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('city')}</p>
                <p className="font-bold text-navy-950 text-sm mt-0.5">{selectedMember.currentCity}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('profession')}</p>
                <p className="font-bold text-navy-950 text-sm mt-0.5">{selectedMember.profession || (isGujarati ? 'ઉપલબ્ધ નથી' : 'N/A')}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('educationLevel')}</p>
                <p className="font-bold text-navy-950 text-sm mt-0.5">{selectedMember.education || (isGujarati ? 'ઉપલબ્ધ નથી' : 'N/A')}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('bloodGroup')}</p>
                <p className="font-bold text-red-600 text-sm mt-0.5">{selectedMember.bloodGroup || (isGujarati ? 'અજ્ઞાત' : 'N/A')}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-medium">{t('maritalStatusText')}</p>
                <p className="font-bold text-navy-950 text-sm mt-0.5">{selectedMember.maritalStatus || (isGujarati ? 'પરિણીત' : 'Married')}</p>
              </div>
            </div>

            {/* Contact Details (With Privacy Filter Notice) */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-700" />
                <span>{isGujarati ? 'સંપર્ક અને સરનામું' : 'Contact & Address'}</span>
              </h4>

              <div className="text-xs space-y-1 text-slate-700">
                <p>
                  <strong className="text-slate-900">{t('phone')}:</strong>{' '}
                  <span className="font-mono">{selectedMember.phone}</span>
                </p>
                <p>
                  <strong className="text-slate-900">{t('email')}:</strong>{' '}
                  <span>{selectedMember.email || (isGujarati ? 'ખાનગી' : 'Private')}</span>
                </p>
                <p>
                  <strong className="text-slate-900">{isGujarati ? 'સરનામું:' : 'Address:'}</strong>{' '}
                  <span>{selectedMember.address || `${selectedMember.currentCity}, ${isGujarati ? 'ગુજરાત' : 'Gujarat'}`}</span>
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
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
