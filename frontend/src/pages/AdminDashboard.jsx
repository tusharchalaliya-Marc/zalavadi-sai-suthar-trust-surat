import React, { useState, useEffect } from 'react';
import {
  Layers,
  Users,
  Home as HomeIcon,
  Calendar,
  Newspaper,
  Image as ImageIcon,
  Briefcase,
  GraduationCap,
  Heart,
  DollarSign,
  UserCheck,
  Settings,
  ShieldCheck,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Search,
  Filter,
  Eye,
  AlertCircle,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { t, isGujarati } = useLanguage();
  const { success, error } = useNotification();

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // Module state collections
  const [members, setMembers] = useState([]);
  const [families, setFamilies] = useState([]);
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [businesses, setBusinesses] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [donations, setDonations] = useState([]);
  const [users, setUsers] = useState([]);
  const [committee, setCommittee] = useState([]);
  const [siteSettings, setSiteSettings] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryForm, setGalleryForm] = useState({
    titleGujarati: '',
    titleEnglish: '',
    albumName: 'વાર્ષિક મહોત્સવ (Annual Fest)',
    caption: '',
    eventDate: new Date().toISOString().split('T')[0],
    isFeatured: true,
  });
  const [uploadingGallery, setUploadingGallery] = useState(false);

  // Search within current module
  const [moduleSearch, setModuleSearch] = useState('');
  const [memberFilterStatus, setMemberFilterStatus] = useState('all');

  // Fetch admin stats
  const fetchAdminStats = () => {
    api.get('/stats/admin')
      .then(res => res.success && setStats(res.stats))
      .catch(console.error);
  };

  useEffect(() => {
    fetchAdminStats();
  }, []);

  // Fetch module specific data when tab changes
  useEffect(() => {
    setModuleSearch('');
    if (activeTab === 'members') {
      api.get('/members', { status: 'all', limit: 300 }).then(r => r.success && setMembers(r.members || []));
    } else if (activeTab === 'families') {
      api.get('/families').then(r => r.success && setFamilies(r.families));
    } else if (activeTab === 'events') {
      api.get('/events').then(r => r.success && setEvents(r.events));
    } else if (activeTab === 'news') {
      api.get('/news').then(r => r.success && setNews(r.news));
    } else if (activeTab === 'businesses') {
      api.get('/businesses').then(r => r.success && setBusinesses(r.businesses));
    } else if (activeTab === 'education') {
      api.get('/education').then(r => r.success && setAchievements(r.achievements));
    } else if (activeTab === 'donations') {
      api.get('/donations').then(r => r.success && setDonations(r.donations));
    } else if (activeTab === 'users') {
      api.get('/auth/users').then(r => r.success && setUsers(r.users));
    } else if (activeTab === 'committee') {
      api.get('/committee').then(r => r.success && setCommittee(r.committee));
    } else if (activeTab === 'gallery') {
      api.get('/gallery').then(r => r.success && setGalleryItems(r.photos || []));
    } else if (activeTab === 'settings') {
      api.get('/settings').then(r => r.success && setSiteSettings(r.settings));
    }
  }, [activeTab]);

  // Member Approval / Rejection Handlers
  const handleMemberStatus = async (id, status) => {
    try {
      const res = await api.put(`/members/${id}/status`, { status });
      if (res.success) {
        success(res.message);
        setMembers(prev => prev.map(m => (m._id === id ? { ...m, status } : m)));
        fetchAdminStats();
      }
    } catch (err) {
      error(err.message || 'Status update failed');
    }
  };

  // Business Approval
  const handleBusinessStatus = async (id, status) => {
    try {
      const res = await api.put(`/businesses/${id}/status`, { status });
      if (res.success) {
        success(res.message);
        setBusinesses(prev => prev.map(b => (b._id === id ? { ...b, status } : b)));
        fetchAdminStats();
      }
    } catch (err) {
      error(err.message || 'Error updating business');
    }
  };

  // Achievement Approval
  const handleAchievementStatus = async (id, status) => {
    try {
      const res = await api.put(`/education/${id}/status`, { status });
      if (res.success) {
        success(res.message);
        setAchievements(prev => prev.map(a => (a._id === id ? { ...a, status } : a)));
        fetchAdminStats();
      }
    } catch (err) {
      error(err.message || 'Error updating achievement');
    }
  };

  // Delete Entity Handler
  const handleDeleteItem = async (endpoint, id, stateSetter) => {
    if (!window.confirm('શું તમે ખરેખર આ રેકોર્ડ કાઢી નાખવા માંગો છો? (Are you sure you want to delete?)')) return;
    try {
      const res = await api.delete(`${endpoint}/${id}`);
      if (res.success) {
        success('રેકોર્ડ સફળતાપૂર્વક કાઢી નાખ્યો');
        stateSetter(prev => prev.filter(it => it._id !== id && it.id !== id));
        fetchAdminStats();
      }
    } catch (err) {
      error(err.message || 'Delete failed');
    }
  };

  // Save Site Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/settings', siteSettings);
      if (res.success) {
        success(res.message);
      }
    } catch (err) {
      error(err.message || 'Error saving settings');
    }
  };

  // Bulk Upload Photos & Videos to Gallery (Admin / Super Admin only)
  const handleBulkGalleryUpload = async (e) => {
    e.preventDefault();
    if (galleryFiles.length === 0) {
      error(isGujarati ? 'કૃપા કરી ઓછામાં ઓછો એક ફોટો કે વિડિયો પસંદ કરો.' : 'Please select at least one photo or video.');
      return;
    }
    if (!galleryForm.titleGujarati.trim()) {
      error(isGujarati ? 'કૃપા કરી ફોટો/વિડિયોનું શીર્ષક લખો.' : 'Please enter a title.');
      return;
    }

    setUploadingGallery(true);
    try {
      const uploadRes = await api.uploadMultiple(galleryFiles);
      if (!uploadRes.success || !uploadRes.files) {
        throw new Error('File upload failed');
      }

      const bulkRes = await api.post('/gallery/bulk', {
        items: uploadRes.files,
        titleGujarati: galleryForm.titleGujarati,
        titleEnglish: galleryForm.titleEnglish || galleryForm.titleGujarati,
        albumName: galleryForm.albumName || 'વાર્ષિક મહોત્સવ (Annual Fest)',
        caption: galleryForm.caption,
        eventDate: galleryForm.eventDate,
        isFeatured: galleryForm.isFeatured,
      });

      if (bulkRes.success) {
        success(isGujarati ? `${uploadRes.files.length} ફોટો/વિડિયો સફળતાપૂર્વક ગેલેરીમાં અપલોડ થયા!` : `${uploadRes.files.length} items uploaded to gallery!`);
        setGalleryFiles([]);
        setGalleryForm({
          titleGujarati: '',
          titleEnglish: '',
          albumName: 'વાર્ષિક મહોત્સવ (Annual Fest)',
          caption: '',
          eventDate: new Date().toISOString().split('T')[0],
          isFeatured: true,
        });
        api.get('/gallery').then(r => r.success && setGalleryItems(r.photos || []));
      }
    } catch (err) {
      error(err.message || 'Gallery upload failed');
    } finally {
      setUploadingGallery(false);
    }
  };

  const navModules = [
    { id: 'overview', name: isGujarati ? 'ડેશબોર્ડ સારાંશ' : 'Overview', icon: Layers },
    { id: 'members', name: isGujarati ? 'સભ્ય મેનેજમેન્ટ' : 'Members', icon: Users, badge: stats?.members?.pending },
    { id: 'families', name: isGujarati ? 'પરિવાર મેનેજમેન્ટ' : 'Families', icon: HomeIcon },
    { id: 'gallery', name: isGujarati ? 'ગેલેરી (ફોટો / વિડિયો)' : 'Gallery (Media)', icon: ImageIcon },
    { id: 'events', name: isGujarati ? 'કાર્યક્રમ મેનેજમેન્ટ' : 'Events', icon: Calendar },
    { id: 'news', name: isGujarati ? 'સમાચાર & બેસણું' : 'News & Notices', icon: Newspaper },
    { id: 'businesses', name: isGujarati ? 'વેપાર ડિરેક્ટરી' : 'Businesses', icon: Briefcase, badge: stats?.businesses?.pending },
    { id: 'education', name: isGujarati ? 'શિક્ષણ & સિદ્ધિઓ' : 'Education', icon: GraduationCap, badge: stats?.achievements?.pending },
    { id: 'donations', name: isGujarati ? 'દાન & રસીદો' : 'Donations', icon: DollarSign, badge: stats?.donations?.pendingCount },
    { id: 'committee', name: isGujarati ? 'કારોબારી સમિતિ' : 'Committee', icon: ShieldCheck },
    { id: 'users', name: isGujarati ? 'યુઝર્સ & રોલ્સ' : 'Users & Roles', icon: UserCheck },
    { id: 'settings', name: isGujarati ? 'વેબસાઇટ સેટિંગ્સ' : 'Site Settings', icon: Settings },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-subtle pb-5">
        <div>
          <span className="px-3 py-1 rounded bg-primary text-on-primary text-xs font-bold uppercase tracking-wider inline-block">
            {t('adminDashboard')}
          </span>
          <h1 className="font-headline text-xl sm:text-3xl font-bold text-primary mt-2">
            {isGujarati ? 'સમાજ વહીવટી નિયંત્રણ કેન્દ્ર (Admin Panel)' : 'Samaj Management Admin Panel'}
          </h1>
          <p className="text-xs text-on-surface-muted mt-0.5">
            {user?.email} • રોલ: <span className="font-bold text-primary uppercase">{user?.role}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchAdminStats}
            className="min-h-[44px] px-3 rounded bg-surface border border-outline hover:bg-sand-tint text-primary transition"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded bg-primary text-on-primary text-xs font-bold hover:bg-maroon transition"
          >
            <span>લાઇવ સાઇટ જુઓ</span>
            <ExternalLink className="w-3.5 h-3.5 text-sand" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Admin Navigation Sidebar (Horizontal scrollable tabs on mobile/tablet, vertical sidebar on lg) */}
        <div className="lg:col-span-3 bg-surface rounded p-2.5 lg:p-4 border border-outline flex lg:flex-col overflow-x-auto no-scrollbar lg:overflow-visible gap-1.5 lg:gap-1">
          {navModules.map(mod => {
            const Icon = mod.icon;
            const isActive = activeTab === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveTab(mod.id)}
                className={`lg:w-full flex items-center justify-between gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-sand' : 'text-on-surface-muted'}`} />
                  <span>{mod.name}</span>
                </div>
                {mod.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-error text-on-primary font-bold">
                    {mod.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Admin Work Area */}
        <div className="lg:col-span-9 bg-surface rounded p-4 sm:p-6 lg:p-8 border border-outline min-h-[500px]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h2 className="font-headline text-xl font-bold text-primary">
                {isGujarati ? 'સિસ્ટમ આંકડાકીય વિહંગાવલોકન (System KPIs)' : 'System Overview'}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded bg-surface-container border border-outline space-y-1">
                  <p className="text-xs text-on-surface-muted font-medium">કુલ સભ્યો</p>
                  <p className="font-headline text-2xl font-bold text-primary">{stats?.members?.total || 0}</p>
                  <p className="text-[11px] text-warning font-semibold">{stats?.members?.pending || 0} મંજૂરી બાકી</p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 space-y-1">
                  <p className="text-xs text-slate-500 font-medium">કુલ પરિવારો</p>
                  <p className="text-2xl font-extrabold text-navy-950">{stats?.families?.total || 0}</p>
                  <p className="text-[11px] text-slate-400">પરિવાર વૃક્ષ સક્રિય</p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-1">
                  <p className="text-xs text-slate-500 font-medium">કુલ દાન રકમ</p>
                  <p className="text-2xl font-extrabold text-emerald-950">₹ {Number(stats?.donations?.totalAmount || 0).toLocaleString('en-IN')}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">{stats?.donations?.pendingCount || 0} વેરિફિકેશન બાકી</p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                  <p className="text-xs text-slate-500 font-medium">આગામી કાર્યક્રમો</p>
                  <p className="text-2xl font-extrabold text-blue-950">{stats?.events?.upcoming || 0}</p>
                  <p className="text-[11px] text-slate-400">કુલ કાર્યક્રમો: {stats?.events?.total || 0}</p>
                </div>
              </div>

              {/* Pending Approvals Alert Section */}
              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>મંજૂરી માટે બાકી અરજીઓ (Pending Admin Approvals)</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                  <button onClick={() => setActiveTab('members')} className="underline hover:text-navy-900">
                    {stats?.members?.pending || 0} સભ્ય નોંધણી
                  </button>
                  <span>•</span>
                  <button onClick={() => setActiveTab('businesses')} className="underline hover:text-navy-900">
                    {stats?.businesses?.pending || 0} વ્યવસાય લિસ્ટિંગ
                  </button>
                  <span>•</span>
                  <button onClick={() => setActiveTab('education')} className="underline hover:text-navy-900">
                    {stats?.achievements?.pending || 0} વિદ્યાર્થી સિદ્ધિઓ
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERS MANAGEMENT */}
          {activeTab === 'members' && (() => {
            const pendingCount = members.filter(m => m.status === 'pending').length;
            const approvedCount = members.filter(m => m.status === 'approved').length;
            const rejectedCount = members.filter(m => m.status === 'rejected').length;

            const displayedMembers = members.filter(m => {
              const matchesStatus = memberFilterStatus === 'all' || m.status === memberFilterStatus;
              const s = moduleSearch.toLowerCase().trim();
              const matchesSearch = !s || (
                (m.fullNameGujarati && m.fullNameGujarati.toLowerCase().includes(s)) ||
                (m.fullNameEnglish && m.fullNameEnglish.toLowerCase().includes(s)) ||
                (m.email && m.email.toLowerCase().includes(s)) ||
                (m.phone && m.phone.includes(s)) ||
                (m.nativeVillage && m.nativeVillage.toLowerCase().includes(s))
              );
              return matchesStatus && matchesSearch;
            });

            const handleApproveAllPending = async () => {
              const pendings = members.filter(m => m.status === 'pending');
              if (pendings.length === 0) return;
              for (const p of pendings) {
                await handleMemberStatus(p._id, 'approved');
              }
              success(isGujarati ? 'તમામ બાકી સભ્યો સફળતાપૂર્વક મંજૂર કરવામાં આવ્યા!' : 'All pending members approved!');
            };

            return (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-navy-950">સભ્ય મેનેજમેન્ટ (Member Directory)</h3>
                    <p className="text-xs text-slate-500">નવી સભ્ય અરજીઓ ચકાસો, મંજૂર કરો અથવા ડિરેક્ટરીમાંથી મેનેજ કરો</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {pendingCount > 0 && (
                      <button
                        onClick={handleApproveAllPending}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>બધા પેન્ડિંગ મંજૂર કરો ({pendingCount})</span>
                      </button>
                    )}
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-navy-100 text-navy-900">
                      કુલ: {members.length}
                    </span>
                  </div>
                </div>

                {/* Status Filter Tabs & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                    <button
                      onClick={() => setMemberFilterStatus('all')}
                      className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${memberFilterStatus === 'all'
                          ? 'bg-navy-950 text-gold-400 shadow-sm'
                          : 'text-slate-600 hover:bg-white'
                        }`}
                    >
                      બધા ({members.length})
                    </button>
                    <button
                      onClick={() => setMemberFilterStatus('pending')}
                      className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1.5 ${memberFilterStatus === 'pending'
                          ? 'bg-amber-500 text-navy-950 shadow-sm'
                          : 'text-amber-800 hover:bg-white'
                        }`}
                    >
                      <span>ચકાસણી બાકી</span>
                      <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${memberFilterStatus === 'pending' ? 'bg-navy-950 text-gold-400' : 'bg-amber-100 text-amber-900'
                        }`}>
                        {pendingCount}
                      </span>
                    </button>
                    <button
                      onClick={() => setMemberFilterStatus('approved')}
                      className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${memberFilterStatus === 'approved'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-white'
                        }`}
                    >
                      માન્ય ({approvedCount})
                    </button>
                    <button
                      onClick={() => setMemberFilterStatus('rejected')}
                      className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${memberFilterStatus === 'rejected'
                          ? 'bg-red-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-white'
                        }`}
                    >
                      નામંજૂર ({rejectedCount})
                    </button>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <input
                      type="text"
                      placeholder="નામ, ઈમેલ કે ફોનથી શોધો..."
                      value={moduleSearch}
                      onChange={e => setModuleSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-navy-900 focus:outline-none bg-white"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                {pendingCount > 0 && memberFilterStatus !== 'pending' && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-900">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span><strong>{pendingCount} સભ્યો</strong> મંજૂરી (Admin Approval) ની રાહ જોઈ રહ્યા છે.</span>
                    </div>
                    <button
                      onClick={() => setMemberFilterStatus('pending')}
                      className="text-navy-900 font-bold underline hover:text-navy-700"
                    >
                      જુઓ અને મંજૂર કરો &rarr;
                    </button>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase">
                        <th className="pb-3 px-2">ઈમેલ (User ID)</th>
                        <th className="pb-3 px-2">નામ</th>
                        <th className="pb-3 px-2">ગામ / શહેર</th>
                        <th className="pb-3 px-2">ફોન નંબર</th>
                        <th className="pb-3 px-2">સ્થિતિ</th>
                        <th className="pb-3 px-2 text-right">ક્રિયા (Actions)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {displayedMembers.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="py-8 text-center text-slate-400 text-xs">
                            કોઈ સભ્યો મળ્યા નથી.
                          </td>
                        </tr>
                      ) : (
                        displayedMembers.map(m => (
                          <tr key={m._id} className="hover:bg-slate-50">
                            <td className="py-3 px-2 font-mono text-slate-800 font-medium">{m.email}</td>
                            <td className="py-3 px-2 font-bold text-slate-900">
                              {m.fullNameGujarati}
                              <div className="text-[10px] text-slate-400 font-normal">{m.fullNameEnglish}</div>
                            </td>
                            <td className="py-3 px-2 text-slate-600">{m.nativeVillage}</td>
                            <td className="py-3 px-2 font-mono text-slate-600">{m.phone}</td>
                            <td className="py-3 px-2">
                              <span
                                className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${m.status === 'approved'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : m.status === 'pending'
                                      ? 'bg-amber-100 text-amber-800 font-extrabold animate-pulse'
                                      : 'bg-red-100 text-red-800'
                                  }`}
                              >
                                {m.status === 'approved' ? 'માન્ય (Approved)' : m.status === 'pending' ? 'બાકી (Pending)' : 'નામંજૂર (Rejected)'}
                              </span>
                            </td>
                            <td className="py-3 px-2 text-right space-x-1 whitespace-nowrap">
                              {m.status !== 'approved' && (
                                <button
                                  onClick={() => handleMemberStatus(m._id, 'approved')}
                                  className="px-2 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition inline-flex items-center gap-1 font-bold text-[11px]"
                                  title="Approve Member"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>મંજૂર કરો</span>
                                </button>
                              )}
                              {m.status !== 'rejected' && (
                                <button
                                  onClick={() => handleMemberStatus(m._id, 'rejected')}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-600 hover:text-white transition"
                                  title="Reject Member"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteItem('/members', m._id, setMembers)}
                                className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()}

          {/* TAB 3: FAMILIES MANAGEMENT */}
          {activeTab === 'families' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">પરિવાર મેનેજમેન્ટ (Family Directory)</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gold-100 text-gold-900">
                  કુલ: {families.length}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase">
                      <th className="pb-3 px-2">પરિવાર કોડ</th>
                      <th className="pb-3 px-2">પરિવાર નામ</th>
                      <th className="pb-3 px-2">મોભી (Head)</th>
                      <th className="pb-3 px-2">ગામ</th>
                      <th className="pb-3 px-2">સભ્યો</th>
                      <th className="pb-3 px-2 text-right">ક્રિયા</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {families.map(f => (
                      <tr key={f._id} className="hover:bg-slate-50">
                        <td className="py-3 px-2 font-mono font-bold text-gold-800">{f.familyCode}</td>
                        <td className="py-3 px-2 font-bold text-slate-900">{f.familyNameGujarati}</td>
                        <td className="py-3 px-2 text-slate-700">{f.headName}</td>
                        <td className="py-3 px-2 text-slate-600">{f.nativeVillage}</td>
                        <td className="py-3 px-2 font-semibold text-navy-950">
                          {f.totalMembers || (f.members && f.members.length) || 1} સભ્યો
                        </td>
                        <td className="py-3 px-2 text-right">
                          <button
                            onClick={() => handleDeleteItem('/families', f._id, setFamilies)}
                            className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: EVENTS MANAGEMENT */}
          {activeTab === 'events' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">કાર્યક્રમ મેનેજમેન્ટ (Events)</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                  કુલ: {events.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {events.map(ev => (
                  <div key={ev._id} className="py-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-bold text-sm text-navy-950">{ev.titleGujarati}</p>
                      <p className="text-slate-500">{ev.date} • {ev.venue}, {ev.city}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 mt-1 inline-block uppercase font-bold">
                        {ev.category} • {ev.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-600">
                        {ev.registeredMembers ? ev.registeredMembers.length : 0} રજિસ્ટ્રેશન
                      </span>
                      <button
                        onClick={() => handleDeleteItem('/events', ev._id, setEvents)}
                        className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BUSINESS MANAGEMENT */}
          {activeTab === 'businesses' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">વેપાર લિસ્ટિંગ મંજૂરી (Business Management)</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                  કુલ: {businesses.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {businesses.map(b => (
                  <div key={b._id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-sm text-navy-950">{b.businessName}</p>
                      <p className="text-slate-500">{b.ownerName} • {b.city} ({b.category})</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block ${b.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                        {b.status}
                      </span>
                    </div>

                    <div className="space-x-1 whitespace-nowrap">
                      {b.status !== 'approved' && (
                        <button
                          onClick={() => handleBusinessStatus(b._id, 'approved')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteItem('/businesses', b._id, setBusinesses)}
                        className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: DONATIONS MANAGEMENT */}
          {activeTab === 'donations' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">દાન & ફંડ વેરિફિકેશન (Donations)</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                  કુલ: {donations.length}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase">
                      <th className="pb-3 px-2">રસીદ નં</th>
                      <th className="pb-3 px-2">દાતાનું નામ</th>
                      <th className="pb-3 px-2">ગામ</th>
                      <th className="pb-3 px-2">રકમ (₹)</th>
                      <th className="pb-3 px-2">સ્થિતિ</th>
                      <th className="pb-3 px-2 text-right">ક્રિયા</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {donations.map(d => (
                      <tr key={d._id} className="hover:bg-slate-50">
                        <td className="py-3 px-2 font-mono font-bold text-navy-950">{d.receiptNumber}</td>
                        <td className="py-3 px-2 font-bold text-slate-900">{d.donorNameGujarati}</td>
                        <td className="py-3 px-2 text-slate-600">{d.village}</td>
                        <td className="py-3 px-2 font-bold text-emerald-700">₹ {Number(d.amount).toLocaleString('en-IN')}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${d.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                            {d.status}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <button
                            onClick={() => handleDeleteItem('/donations', d._id, setDonations)}
                            className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: USERS & ROLES */}
          {activeTab === 'users' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">સિસ્ટમ યુઝર્સ અને પરમિશન્સ</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-100 text-purple-900">
                  કુલ: {users.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {users.map(u => (
                  <div key={u.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{u.email}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-navy-50 text-navy-800 font-bold uppercase mt-1 inline-block">
                        રોલ: {u.role}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          const newRole = e.target.value;
                          await api.put(`/auth/users/${u.id}`, { role: newRole });
                          success('રોલ અપડેટ થયો');
                          setUsers(prev => prev.map(usr => usr.id === u.id ? { ...usr, role: newRole } : usr));
                        }}
                        className="px-2 py-1 rounded-lg border border-slate-200 text-xs bg-white"
                      >
                        <option value="super_admin">સુપર એડમિન</option>
                        <option value="admin">સમાજ એડમિન</option>
                        <option value="committee">કારોબારી સભ્ય</option>
                        <option value="member">માન્ય સભ્ય</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: WEBSITE SETTINGS */}
          {activeTab === 'settings' && siteSettings && (
            <form onSubmit={handleSaveSettings} className="space-y-5 text-xs">
              <div className="border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">વેબસાઇટ ગ્લોબલ સેટિંગ્સ</h3>
                <p className="text-slate-500">સમાજનું નામ, સૂત્રો, સરનામું અને બેંક ખાતા વિગત</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સમાજ નામ (ગુજરાતીમાં)</label>
                  <input
                    type="text"
                    value={siteSettings.siteNameGujarati || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, siteNameGujarati: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Samaj Name (English)</label>
                  <input
                    type="text"
                    value={siteSettings.siteNameEnglish || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, siteNameEnglish: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">સૂત્ર / સ્લોગન</label>
                <input
                  type="text"
                  value={siteSettings.sloganGujarati || ''}
                  onChange={(e) => setSiteSettings({ ...siteSettings, sloganGujarati: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સંપર્ક ફોન</label>
                  <input
                    type="text"
                    value={siteSettings.phone || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ઈમેલ એડ્રેસ</label>
                  <input
                    type="text"
                    value={siteSettings.email || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">સમાજ ભવન સરનામું</label>
                <input
                  type="text"
                  value={siteSettings.addressGujarati || ''}
                  onChange={(e) => setSiteSettings({ ...siteSettings, addressGujarati: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold hover:bg-navy-900 transition"
              >
                સેટિંગ્સ સેવ કરો
              </button>
            </form>
          )}

          {/* TAB 10: COMMITTEE MANAGEMENT */}
          {activeTab === 'committee' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">કારોબારી સમિતિ હોદ્દેદારો</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gold-100 text-gold-900">
                  કુલ: {committee.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {committee.map(c => (
                  <div key={c._id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{c.nameGujarati} ({c.designationGujarati})</p>
                      <p className="text-slate-500">{c.village} • {c.phone}</p>
                    </div>

                    <button
                      onClick={() => handleDeleteItem('/committee', c._id, setCommittee)}
                      className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: NEWS MANAGEMENT */}
          {activeTab === 'news' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">સમાચાર & બેસણું નોટિસ મેનેજમેન્ટ</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                  કુલ: {news.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {news.map(n => (
                  <div key={n._id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{n.titleGujarati}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 uppercase font-bold text-slate-700">
                        {n.category} • {n.publishDate}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDeleteItem('/news', n._id, setNews)}
                      className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 12: EDUCATION ACHIEVEMENTS */}
          {activeTab === 'education' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">વિદ્યાર્થી સિદ્ધિઓ & સ્કોલરશિપ</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                  કુલ: {achievements.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {achievements.map(a => (
                  <div key={a._id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{a.studentName} - {a.title}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${a.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                        {a.status}
                      </span>
                    </div>

                    <div className="space-x-1">
                      {a.status !== 'approved' && (
                        <button
                          onClick={() => handleAchievementStatus(a._id, 'approved')}
                          className="px-2 py-1 rounded bg-emerald-600 text-white font-bold"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteItem('/education', a._id, setAchievements)}
                        className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 13: GALLERY BULK PHOTO & VIDEO UPLOAD (Admin & Super Admin Only) */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3">
                <div>
                  <h3 className="text-lg font-bold text-navy-950">ગેલેરી મેનેજમેન્ટ (બલ્ક ફોટો અને વિડિયો અપલોડ)</h3>
                  <p className="text-xs text-slate-500">ફક્ત Admin અને Super Admin એકસાથે ઘણા બધા ફોટો અને વિડિયો વિગતો સાથે અપલોડ કરી શકે છે</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 self-start sm:self-auto">
                  કુલ મીડિયા: {galleryItems.length}
                </span>
              </div>

              <form onSubmit={handleBulkGalleryUpload} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">શીર્ષક (Title - ગુજરાતી) *</label>
                    <input
                      type="text"
                      required
                      value={galleryForm.titleGujarati}
                      onChange={(e) => setGalleryForm({ ...galleryForm, titleGujarati: e.target.value })}
                      placeholder="દા.ત. વાર્ષિક સ્નેહ મિલન અને તેજસ્વી તારલા સન્માન"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Title (English - Optional)</label>
                    <input
                      type="text"
                      value={galleryForm.titleEnglish}
                      onChange={(e) => setGalleryForm({ ...galleryForm, titleEnglish: e.target.value })}
                      placeholder="e.g. Annual Gathering & Student Felicitation"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">કાર્યક્રમ / આલ્બમનું નામ</label>
                    <input
                      type="text"
                      value={galleryForm.albumName}
                      onChange={(e) => setGalleryForm({ ...galleryForm, albumName: e.target.value })}
                      placeholder="દા.ત. વાર્ષિક મહોત્સવ (Annual Fest)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">તારીખ (Event Date)</label>
                    <input
                      type="date"
                      value={galleryForm.eventDate}
                      onChange={(e) => setGalleryForm({ ...galleryForm, eventDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">વિગત / વર્ણન (Hover Detail / Caption)</label>
                  <textarea
                    rows="2"
                    value={galleryForm.caption}
                    onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                    placeholder="ફોટા કે વિડિયો પર માઉસ લઈ જતાં જે વિગત બતાવવી હોય તે અહીં લખો..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">ફોટો અને વિડિયો પસંદ કરો (એકસાથે ઘણા બધા પસંદ કરી શકો છો) *</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setGalleryFiles(prev => [...prev, ...files]);
                    }}
                    className="block w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-navy-950 file:text-gold-400 hover:file:bg-navy-900 cursor-pointer"
                  />
                  {galleryFiles.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="font-bold text-navy-950">પસંદ કરેલ ફાઇલો ({galleryFiles.length}):</p>
                      <div className="flex flex-wrap gap-2">
                        {galleryFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px]">
                            <span className="font-semibold text-navy-900 max-w-[160px] truncate">{file.name}</span>
                            <span className="text-slate-400">({file.type.startsWith('video/') ? 'Video' : 'Photo'})</span>
                            <button
                              type="button"
                              onClick={() => setGalleryFiles(prev => prev.filter((_, i) => i !== idx))}
                              className="text-red-500 hover:text-red-700 font-bold ml-1"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={galleryForm.isFeatured}
                      onChange={(e) => setGalleryForm({ ...galleryForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 rounded text-gold-600"
                    />
                    <span>હોમ પેજ પર પણ બતાવો (Featured on Home)</span>
                  </label>

                  <button
                    type="submit"
                    disabled={uploadingGallery}
                    className="px-6 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold hover:bg-navy-900 transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{uploadingGallery ? 'અપલોડ થઈ રહ્યું છે...' : 'તમામ ફોટો/વિડિયો અપલોડ કરો'}</span>
                  </button>
                </div>
              </form>

              {/* Uploaded Gallery Items List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {galleryItems.map(item => {
                  const isVid = item.mediaType === 'video' || /\.(mp4|webm|mov|avi|mkv|m4v)(\?|$)/i.test(item.imageUrl || '');
                  return (
                    <div key={item._id} className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm flex flex-col">
                      <div className="relative h-40 bg-navy-950">
                        {isVid ? (
                          <video src={item.imageUrl} className="w-full h-full object-cover" muted controls />
                        ) : (
                          <img src={item.imageUrl} alt={item.titleGujarati} className="w-full h-full object-cover" />
                        )}
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-navy-950/80 text-gold-400 text-[10px] font-bold">
                          {isVid ? 'VIDEO' : 'PHOTO'}
                        </span>
                        <button
                          onClick={() => handleDeleteItem('/gallery', item._id, setGalleryItems)}
                          className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition shadow-sm"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="p-3 text-xs space-y-1">
                        <p className="font-bold text-navy-950 line-clamp-1">{item.titleGujarati}</p>
                        {item.caption && <p className="text-slate-500 line-clamp-2 text-[11px]">{item.caption}</p>}
                        <p className="text-[10px] text-gold-700 font-semibold">{item.albumName} • {item.uploadedBy || 'Admin'}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
