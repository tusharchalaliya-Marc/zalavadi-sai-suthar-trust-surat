import React, { useState, useEffect } from 'react';
import { getMemberAvatar, compressImageToBase64 } from '../utils/avatar';
import {
  User,
  ShieldCheck,
  CreditCard,
  Lock,
  Edit,
  Save,
  KeyRound,
  CheckCircle2,
  Calendar,
  Briefcase,
  Heart,
  MapPin,
  Phone,
  Mail,
  Loader2,
  AlertCircle,
  Camera,
  Upload,
  Users,
  Home,
  Plus,
  Trash2,
  X,
  Sparkles,
  Eye,
  EyeOff,
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';

export default function MemberDashboard() {
  const { user, refreshUser, updateMemberProfile } = useAuth();
  const { t, isGujarati } = useLanguage();
  const { success, error } = useNotification();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    fullNameGujarati: '',
    fullNameEnglish: '',
    phone: '',
    currentCity: '',
    address: '',
    education: '',
    profession: '',
    bloodGroup: 'B+',
    dob: '',
    age: '',
    mosalAtak: '',
    maritalStatus: 'પરિણીત',
    gender: 'Male',
    photo: '',
    privacySettings: {
      showPhone: true,
      showAddress: false,
      showEmail: false,
    },
  });

  const [passwordForm, setPasswordForm] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [showNewPassword, setShowNewPassword] = useState(false);

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: 'bg-outline-subtle', textColor: 'text-on-surface-muted' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 8 && /[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score += 1;
    if (/\d/.test(pwd)) score += 1;
    if (/[!@#$%^&*(),.?":{}|<>_\-]/.test(pwd)) score += 1;

    if (score <= 1) {
      return {
        score: 1,
        label: isGujarati ? 'નબળો (Weak)' : 'Weak',
        color: 'bg-error',
        textColor: 'text-error',
      };
    }
    if (score === 2) {
      return {
        score: 2,
        label: isGujarati ? 'મધ્યમ (Fair)' : 'Fair',
        color: 'bg-warning',
        textColor: 'text-warning',
      };
    }
    if (score === 3) {
      return {
        score: 3,
        label: isGujarati ? 'સારો (Good)' : 'Good',
        color: 'bg-primary',
        textColor: 'text-primary',
      };
    }
    return {
      score: 4,
      label: isGujarati ? 'ખૂબ મજબૂત (Strong)' : 'Strong',
      color: 'bg-success',
      textColor: 'text-success',
    };
  };

  // Family State
  const [family, setFamily] = useState(null);
  const [familyLoading, setFamilyLoading] = useState(false);
  const [isHeadOfFamily, setIsHeadOfFamily] = useState(false);
  const [showEditFamilyModal, setShowEditFamilyModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [submittingFamily, setSubmittingFamily] = useState(false);

  const [familyEditForm, setFamilyEditForm] = useState({
    nativeVillage: '',
    kuldevi: '',
    address: '',
    currentCity: '',
    contactPhone: '',
  });

  const [newMemberForm, setNewMemberForm] = useState({
    fullNameGujarati: '',
    fullNameEnglish: '',
    relationshipWithHead: 'પત્ની',
    gender: 'Female',
    dob: '',
    age: '',
    mosalAtak: '',
    education: '',
    profession: '',
    maritalStatus: 'પરિણીત',
    bloodGroup: 'B+',
    phone: '',
    address: '',
    sameAddress: true,
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.memberProfile) {
      const p = user.memberProfile;
      setProfileData({
        fullNameGujarati: p.fullNameGujarati || '',
        fullNameEnglish: p.fullNameEnglish || '',
        phone: p.phone || '',
        currentCity: p.currentCity || '',
        address: p.address || '',
        education: p.education || '',
        profession: p.profession || '',
        bloodGroup: p.bloodGroup || 'B+',
        dob: p.dob || '',
        age: p.age || '',
        mosalAtak: p.mosalAtak || '',
        maritalStatus: p.maritalStatus || 'પરિણીત',
        gender: p.gender || 'Male',
        photo: p.photo || '',
        privacySettings: p.privacySettings || { showPhone: true, showAddress: false, showEmail: false },
      });
      setIsHeadOfFamily(!!p.isHeadOfFamily);
    }
  }, [user]);

  // Load family details when switching to family tab or mount
  const fetchMyFamily = async () => {
    setFamilyLoading(true);
    try {
      const res = await api.get('/families/my-family');
      if (res.success && res.family) {
        setFamily(res.family);
        setIsHeadOfFamily(res.isHeadOfFamily);
        setFamilyEditForm({
          nativeVillage: res.family.nativeVillage || '',
          kuldevi: res.family.kuldevi || '',
          address: res.family.address || '',
          currentCity: res.family.currentCity || '',
          contactPhone: res.family.contactPhone || '',
        });
      }
    } catch (err) {
      console.error('Error fetching family details:', err);
    } finally {
      setFamilyLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'family') {
      fetchMyFamily();
    }
  }, [activeTab]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      error(isGujarati ? 'ફોટો સાઇઝ ૧૦ MB કરતા ઓછી હોવી જોઈએ' : 'Photo size should be less than 10MB');
      return;
    }

    try {
      const compressedBase64 = await compressImageToBase64(file, 280, 0.78);
      setProfileData((prev) => ({ ...prev, photo: compressedBase64 }));
      success(
        isGujarati
          ? 'ફોટો ઓટો-ઓપ્ટિમાઇઝ થઈને પસંદ થયો! સાચવવા માટે નીચે "સાચવો" બટન દબાવો.'
          : 'Photo optimized & selected! Click Save Changes below to update.'
      );
    } catch (err) {
      error(isGujarati ? 'ફોટો પ્રોસેસ કરવામાં ભૂલ આવી.' : 'Failed to process image.');
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!user?.memberProfile?._id) return;

    setSaving(true);
    try {
      await updateMemberProfile(user.memberProfile._id, profileData);
      success(isGujarati ? 'પ્રોફાઇલ અને ફોટો સફળતાપૂર્વક સાચવવામાં આવ્યા!' : 'Profile & photo updated successfully!');
      refreshUser();
    } catch (err) {
      error(err.message || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 6) {
      error(isGujarati ? 'નવો પાસવર્ડ ઓછામાં ઓછો ૬ અક્ષરનો હોવો જોઈએ' : 'Password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      error(isGujarati ? 'નવો પાસવર્ડ અને કન્ફર્મ પાસવર્ડ સરખા નથી' : 'Passwords do not match');
      return;
    }

    try {
      const res = await api.put('/auth/change-password', {
        newPassword: passwordForm.newPassword,
      });
      if (res.success) {
        success(res.message);
        setPasswordForm({ newPassword: '', confirmPassword: '' });
      }
    } catch (err) {
      error(err.message || 'Password change failed');
    }
  };

  // Update Family Details (Head only)
  const handleUpdateFamilySubmit = async (e) => {
    e.preventDefault();
    setSubmittingFamily(true);
    try {
      const res = await api.put('/families/my-family', familyEditForm);
      if (res.success) {
        success(isGujarati ? 'પરિવારની વિગત સફળતાપૂર્વક અપડેટ થઈ ગઈ!' : 'Family details updated successfully!');
        setShowEditFamilyModal(false);
        fetchMyFamily();
        refreshUser();
      }
    } catch (err) {
      error(err.message || 'Failed to update family details');
    } finally {
      setSubmittingFamily(false);
    }
  };

  // Add Family Member (Head only)
  const handleAddMemberSubmit = async (e) => {
    e.preventDefault();
    if (!newMemberForm.fullNameGujarati || !newMemberForm.fullNameEnglish || !newMemberForm.relationshipWithHead) {
      error(isGujarati ? 'કૃપા કરી પૂરું નામ અને સંબંધ દાખલ કરો.' : 'Please enter full name and relationship.');
      return;
    }

    setSubmittingFamily(true);
    try {
      const payload = {
        ...newMemberForm,
        address: newMemberForm.sameAddress ? (family?.address || '') : newMemberForm.address,
      };

      const res = await api.post('/families/my-family/members', payload);
      if (res.success) {
        success(isGujarati ? 'પરિવારના નવા સભ્ય સફળતાપૂર્વક ઉમેરાયા!' : 'Family member added successfully!');
        setShowAddMemberModal(false);
        setNewMemberForm({
          fullNameGujarati: '',
          fullNameEnglish: '',
          relationshipWithHead: 'પત્ની',
          gender: 'Female',
          dob: '',
          age: '',
          mosalAtak: '',
          education: '',
          profession: '',
          maritalStatus: 'પરિણીત',
          bloodGroup: 'B+',
          phone: '',
          address: '',
          sameAddress: true,
        });
        fetchMyFamily();
      }
    } catch (err) {
      error(err.message || 'Failed to add family member');
    } finally {
      setSubmittingFamily(false);
    }
  };

  // Remove Family Member (Head only)
  const handleRemoveMember = async (memberId, memberName) => {
    if (!window.confirm(isGujarati ? `શું તમે ખરેખર ${memberName} ને પરિવારમાંથી હટાવવા માંગો છો?` : `Are you sure you want to remove ${memberName}?`)) {
      return;
    }

    try {
      const res = await api.delete(`/families/my-family/members/${memberId}`);
      if (res.success) {
        success(isGujarati ? 'સભ્યને પરિવારમાંથી હટાવવામાં આવ્યા.' : 'Member removed successfully.');
        fetchMyFamily();
      }
    } catch (err) {
      error(err.message || 'Failed to remove member');
    }
  };

  const member = user?.memberProfile || {};

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Welcome Banner */}
      <div className="bg-primary text-on-primary rounded p-5 sm:p-8 border border-outline flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0 max-w-full">
          <img
            src={getMemberAvatar(member)}
            alt=""
            className="w-16 h-16 sm:w-20 sm:h-20 rounded object-cover border-2 border-sand shrink-0"
          />
          <div className="min-w-0 max-w-full">
            <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
              <span className="text-[11px] sm:text-xs font-mono font-medium px-2.5 py-0.5 rounded bg-surface text-primary flex items-center gap-1.5 max-w-full">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{user?.email || member.email}</span>
              </span>

              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-success-container text-success">
                {user?.status === 'approved' ? 'માન્ય સભ્ય (Approved)' : 'ચકાસણી બાકી (Pending)'}
              </span>

              {isHeadOfFamily && (
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-sand text-primary flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-primary" />
                  <span>મુખ્ય સભ્ય (Family Head)</span>
                </span>
              )}
            </div>
            <h1 className="font-headline text-xl sm:text-2xl font-bold mt-1.5">
              {member.fullNameGujarati || user?.email}
            </h1>
            <p className="text-xs text-sand/90 mt-0.5">
              {member.nativeVillage ? `મૂળ ગામ: ${member.nativeVillage}` : ''} {member.kuldevi ? `• કુળદેવી: ${member.kuldevi}` : ''} • {user?.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('family')}
            className="px-4 min-h-[44px] rounded bg-surface text-primary font-bold text-xs hover:bg-sand-tint transition flex items-center gap-1.5"
          >
            <Users className="w-4 h-4" />
            <span>મારો પરિવાર</span>
          </button>
          <button
            onClick={() => setActiveTab('id_card')}
            className="px-4 min-h-[44px] rounded bg-maroon text-on-primary border border-outline/40 font-bold text-xs hover:bg-maroon/90 transition flex items-center gap-1.5"
          >
            <CreditCard className="w-4 h-4" />
            <span>ડિજિટલ ID</span>
          </button>
        </div>
      </div>

      {/* Pending Approval Notice if account is not yet approved */}
      {(user?.status === 'pending' || member?.status === 'pending') && (
        <div className="bg-warning-container border border-outline rounded p-5 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-warning shrink-0 mt-0.5" />
          <div className="text-xs text-on-surface space-y-1">
            <h4 className="font-bold text-sm text-warning">
              {isGujarati ? 'વહીવટી ચકાસણી પ્રક્રિયા હેઠળ (Pending Admin Approval)' : 'Account Under Admin Verification'}
            </h4>
            <p className="text-on-surface-muted leading-relaxed">
              {isGujarati
                ? 'આપની સભ્ય નોંધણી સફળતાપૂર્વક સબમિટ થઈ ગઈ છે. સમાજના સુરક્ષા નિયમો મુજબ, વહીવટી કમિટી (Admin) દ્વારા આપનું ખાતું મંજૂર (Approved) કરવામાં આવ્યા બાદ જ આપની પ્રોફાઇલ સભ્ય ડિરેક્ટરી અને વૈશ્વિક શોધ (Search) માં અન્ય સભ્યોને દેખાશે.'
                : 'Your membership registration has been submitted. As per community security guidelines, your profile will become visible in the Member Directory and Search to other members once verified and approved by the Samaj Admin.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Navigation Sidebar (Horizontal scrollable tabs on mobile/tablet, vertical sidebar on lg) */}
        <div className="lg:col-span-3 bg-surface rounded p-2.5 lg:p-4 border border-outline flex lg:flex-col overflow-x-auto no-scrollbar lg:overflow-visible gap-1.5 lg:gap-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`lg:w-full flex items-center gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${
              activeTab === 'profile' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>પ્રોફાઇલ એડિટ</span>
          </button>

          <button
            onClick={() => setActiveTab('family')}
            className={`lg:w-full flex items-center gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${
              activeTab === 'family' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>મારો પરિવાર (My Family)</span>
          </button>

          <button
            onClick={() => setActiveTab('id_card')}
            className={`lg:w-full flex items-center gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${
              activeTab === 'id_card' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
            }`}
          >
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>ડિજિટલ સભ્ય ID કાર્ડ</span>
          </button>

          <button
            onClick={() => setActiveTab('privacy')}
            className={`lg:w-full flex items-center gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${
              activeTab === 'privacy' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>પ્રાઇવસી સેટિંગ્સ</span>
          </button>

          <button
            onClick={() => setActiveTab('password')}
            className={`lg:w-full flex items-center gap-2 px-3.5 min-h-[44px] rounded text-xs font-bold transition whitespace-nowrap shrink-0 ${
              activeTab === 'password' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:bg-sand-tint hover:text-primary'
            }`}
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>પાસવર્ડ બદલો</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 bg-surface rounded p-4 sm:p-6 lg:p-8 border border-outline">
          {/* TAB 1: EDIT PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="space-y-6 text-xs">
              <div className="border-b border-outline-subtle pb-3">
                <h3 className="font-headline text-lg font-bold text-primary">અંગત પ્રોફાઇલ વિગત અપડેટ</h3>
                <p className="text-on-surface-muted">તમારો પ્રોફાઇલ ફોટો, વ્યક્તિગત સરનામું, વ્યવસાય, શિક્ષણ અને માહિતી અપડેટ કરો.</p>
              </div>

              {/* Profile Photo Change Section */}
              <div className="p-4 rounded bg-surface-container border border-outline-subtle flex flex-col sm:flex-row items-center gap-5">
                <div className="relative group shrink-0">
                  <img
                    src={getMemberAvatar({ photo: profileData.photo || member.photo, gender: profileData.gender || member.gender })}
                    alt="Profile Avatar"
                    className="w-24 h-24 rounded-2xl object-cover border-4 border-gold-400 shadow-md"
                  />
                  <label
                    htmlFor="profile-photo-upload"
                    className="absolute inset-0 bg-navy-950/60 rounded-2xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition cursor-pointer"
                  >
                    <Camera className="w-6 h-6 text-gold-400 mb-1" />
                    <span className="text-[10px] font-bold">ફોટો બદલો</span>
                  </label>
                  <input
                    id="profile-photo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                <div className="space-y-2 text-center sm:text-left flex-1">
                  <h4 className="font-bold text-sm text-navy-950">પ્રોફાઇલ ફોટો (Profile Picture)</h4>
                  <p className="text-[11px] text-slate-500">
                    તમારા કમ્પ્યુટર અથવા ફોનમાંથી નવો ફોટો અપલોડ કરો (ફોટો આપોઆપ ઓપ્ટિમાઇઝ થઈને સેવ થશે).
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <label
                      htmlFor="profile-photo-upload"
                      className="px-3.5 py-1.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>ફોટો અપલોડ કરો</span>
                    </label>

                    {profileData.photo && profileData.photo !== member.photo && (
                      <button
                        type="button"
                        onClick={() => setProfileData((prev) => ({ ...prev, photo: member.photo || '' }))}
                        className="px-3 py-1.5 rounded-xl bg-slate-200 text-slate-700 font-medium text-xs hover:bg-slate-300 transition"
                      >
                        રદ કરો (Cancel)
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૧. પૂરું નામ (ગુજરાતીમાં)</label>
                  <input
                    type="text"
                    value={profileData.fullNameGujarati}
                    onChange={(e) => setProfileData({ ...profileData, fullNameGujarati: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name (English)</label>
                  <input
                    type="text"
                    value={profileData.fullNameEnglish}
                    onChange={(e) => setProfileData({ ...profileData, fullNameEnglish: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* DOB, Age & Mosal Atak */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૩. જન્મ તારીખ (DOB)</label>
                  <input
                    type="date"
                    value={profileData.dob}
                    onChange={(e) => setProfileData({ ...profileData, dob: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ઉંમર (Age)</label>
                  <input
                    type="number"
                    value={profileData.age}
                    onChange={(e) => setProfileData({ ...profileData, age: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૪. મોસાળ અટક / પિયર અટક</label>
                  <input
                    type="text"
                    value={profileData.mosalAtak}
                    onChange={(e) => setProfileData({ ...profileData, mosalAtak: e.target.value })}
                    placeholder="દા.ત. પરમાર, મકવાણા"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* Education & Profession */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૫. શિક્ષણ (Education)</label>
                  <input
                    type="text"
                    value={profileData.education}
                    onChange={(e) => setProfileData({ ...profileData, education: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૬. હાલની પ્રવૃત્તિ / વ્યવસાય (Profession)</label>
                  <input
                    type="text"
                    value={profileData.profession}
                    onChange={(e) => setProfileData({ ...profileData, profession: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* Marital Status & Blood Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૭. વૈવાહિક દરજ્જો (Marital Status)</label>
                  <select
                    value={profileData.maritalStatus}
                    onChange={(e) => setProfileData({ ...profileData, maritalStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="પરિણીત">પરિણીત (Married)</option>
                    <option value="અપરિણીત">અપરિણીત (Unmarried)</option>
                    <option value="સગાઈ થયેલ">સગાઈ થયેલ (Engaged)</option>
                    <option value="વિધુર/વિધવા">વિધુર / વિધવા (Widowed)</option>
                    <option value="છૂટાછેડા">છૂટાછેડા (Divorced)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">૮. બ્લડ ગ્રૂપ (Blood Group)</label>
                  <select
                    value={profileData.bloodGroup}
                    onChange={(e) => setProfileData({ ...profileData, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="Unknown">ખબર નથી</option>
                  </select>
                </div>
              </div>

              {/* Phone & Current City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">મોબાઇલ નંબર</label>
                  <input
                    type="text"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">હાલનું શહેર</label>
                  <input
                    type="text"
                    value={profileData.currentCity}
                    onChange={(e) => setProfileData({ ...profileData, currentCity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* Individual Address */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">વ્યક્તિગત સરનામું (Individual Address)</label>
                <textarea
                  rows="2"
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  placeholder="આપનું વ્યક્તિગત વર્તમાન સરનામું..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                ></textarea>
                <p className="text-[11px] text-slate-400 mt-1">
                  * વતન, કુળદેવી અને પરિવારના ઘરનું સરનામું 'મારો પરિવાર' ટેબમાંથી મુખ્ય સભ્ય દ્વારા બદલી શકાય છે.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold hover:bg-navy-900 transition flex items-center gap-1.5 shadow-sm"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>સાચવો (Save Changes)</span>
              </button>
            </form>
          )}

          {/* TAB 2: MY FAMILY (👥 મારો પરિવાર) */}
          {activeTab === 'family' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-navy-950 flex items-center gap-2">
                    <Users className="w-6 h-6 text-gold-600" />
                    <span>મારો પરિવાર (Family Directory)</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    આપના પરિવારની વિગત અને પરિવારના તમામ સભ્યોની યાદી.
                  </p>
                </div>

                {isHeadOfFamily && (
                  <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                    <button
                      onClick={() => setShowEditFamilyModal(true)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-950 font-bold text-xs transition flex items-center gap-1.5 border border-slate-300"
                    >
                      <Edit className="w-3.5 h-3.5 text-navy-900" />
                      <span>પરિવાર વિગત બદલો</span>
                    </button>

                    <button
                      onClick={() => setShowAddMemberModal(true)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-extrabold text-xs transition flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ નવો સભ્ય ઉમેરો</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Head / Member Role Notice */}
              <div className={`p-4 rounded-2xl border flex items-start gap-3.5 text-xs ${
                isHeadOfFamily ? 'bg-amber-50/80 border-amber-200 text-amber-950' : 'bg-blue-50/80 border-blue-200 text-blue-950'
              }`}>
                {isHeadOfFamily ? (
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-extrabold text-sm mb-0.5">
                    {isHeadOfFamily
                      ? '👑 આપ પરિવારના મુખ્ય સભ્ય (Head of Family) છો'
                      : '👤 આપ પરિવારના સભ્ય છો'}
                  </h4>
                  <p className="leading-relaxed text-slate-700">
                    {isHeadOfFamily
                      ? 'આપના લોગિનથી આપ પરિવારની મૂળ વિગત (વતન, કુળદેવી, ઘરનું સરનામું) બદલી શકો છો તથા પરિવારના નવા સભ્યો ઉમેરી કે હટાવી શકો છો.'
                      : 'પરિવારની મૂળ વિગત (વતન, કુળદેવી, ઘરનું સરનામું) અને પરિવારમાં નવા સભ્ય ઉમેરવાની કામગીરી ફક્ત પરિવારના મુખ્ય સભ્ય દ્વારા જ થઈ શકે છે.'}
                  </p>
                </div>
              </div>

              {familyLoading ? (
                <div className="py-12 text-center text-slate-500 flex flex-col items-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-gold-600" />
                  <p className="text-xs">પરિવારની વિગતો લોડ થઈ રહી છે...</p>
                </div>
              ) : family ? (
                <div className="space-y-6">
                  {/* Family Card */}
                  <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 border border-gold-500/50 shadow-elevated relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-navy-800 pb-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gold-400 text-navy-950">
                          પરિવાર આઈડી: {family.familyCode}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                          {family.familyNameGujarati || `${member.fullNameGujarati} પરિવાર`}
                        </h2>
                        <p className="text-xs text-slate-400">{family.familyNameEnglish}</p>
                      </div>

                      <div className="text-right sm:border-l sm:border-navy-800 sm:pl-6">
                        <span className="text-[11px] text-slate-400 block">કુલ પરિવારજનો</span>
                        <span className="text-2xl font-black text-gold-400">
                          {(family.members && family.members.length) || 1} સભ્યો
                        </span>
                      </div>
                    </div>

                    {/* Shared Family Cultural & Address Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-5 text-xs">
                      <div className="space-y-1">
                        <span className="text-slate-400 text-[11px] block">વતન / મૂળ ગામ</span>
                        <p className="font-bold text-sm text-gold-300">{family.nativeVillage || 'ઝાલાવાડ'}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-slate-400 text-[11px] block">કુળદેવી (Kuldevi)</span>
                        <p className="font-bold text-sm text-gold-300">{family.kuldevi || 'નથી નોંધાયેલ'}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-slate-400 text-[11px] block">હાલનું શહેર</span>
                        <p className="font-bold text-sm text-white">{family.currentCity || 'નથી નોંધાયેલ'}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-slate-400 text-[11px] block">સંપર્ક ફોન</span>
                        <p className="font-bold text-sm text-white">{family.contactPhone || member.phone || '-'}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-navy-800/80 mt-4 text-xs">
                      <span className="text-slate-400 text-[11px] block">ઘરનું સરનામું (Family Home Address):</span>
                      <p className="text-slate-200 mt-0.5 leading-relaxed">
                        {family.address || 'સરનામું નોંધાયેલ નથી'}
                      </p>
                    </div>
                  </div>

                  {/* Members List */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-extrabold text-navy-950 flex items-center gap-2">
                        <span>પરિવારના સભ્યોની વિગત ({family.members?.length || 0})</span>
                      </h4>
                      {isHeadOfFamily && (
                        <button
                          onClick={() => setShowAddMemberModal(true)}
                          className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ સભ્ય ઉમેરો</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(family.members || []).map((m, idx) => {
                        const isThisMemberHead = m.isHeadOfFamily || String(family.headOfFamilyId) === String(m.memberId || m._id) || m.relationshipWithHead?.includes('મુખ્ય સભ્ય');
                        return (
                          <div
                            key={m._id || m.memberId || idx}
                            className={`rounded-2xl p-4 sm:p-5 border transition shadow-soft flex flex-col justify-between ${
                              isThisMemberHead
                                ? 'bg-gradient-to-br from-amber-50/60 to-white border-gold-300'
                                : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3 border-b pb-3 mb-3">
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h5 className="font-bold text-navy-950 text-sm">
                                      {m.fullNameGujarati || m.nameGujarati}
                                    </h5>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                      isThisMemberHead
                                        ? 'bg-gold-500 text-navy-950'
                                        : 'bg-slate-100 text-slate-700'
                                    }`}>
                                      {m.relationshipWithHead || m.relationship || 'પરિવારજન'}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-slate-400">
                                    {m.fullNameEnglish || m.name}
                                  </p>
                                </div>

                                {isHeadOfFamily && !isThisMemberHead && (
                                  <button
                                    onClick={() => handleRemoveMember(m.memberId || m._id, m.fullNameGujarati || m.nameGujarati)}
                                    title="સભ્યને હટાવો"
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>

                              {/* 8 Detailed fields shown for each family member */}
                              <div className="grid grid-cols-2 gap-y-2 text-xs">
                                <div>
                                  <span className="text-slate-400 text-[10px] block">ઉંમર / જન્મ તારીખ:</span>
                                  <span className="font-semibold text-slate-800">
                                    {m.age ? `${m.age} વર્ષ` : m.dob || '-'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-slate-400 text-[10px] block">મોસાળ / પિયર અટક:</span>
                                  <span className="font-semibold text-slate-800">
                                    {m.mosalAtak || '-'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-slate-400 text-[10px] block">શિક્ષણ (Education):</span>
                                  <span className="font-semibold text-slate-800 truncate block">
                                    {m.education || '-'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-slate-400 text-[10px] block">હાલની પ્રવૃત્તિ:</span>
                                  <span className="font-semibold text-slate-800 truncate block">
                                    {m.profession || '-'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-slate-400 text-[10px] block">વૈવાહિક દરજ્જો:</span>
                                  <span className="font-semibold text-slate-800">
                                    {m.maritalStatus || 'પરિણીત'}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-slate-400 text-[10px] block">બ્લડ ગ્રૂપ:</span>
                                  <span className="font-bold text-red-600">
                                    {m.bloodGroup || 'Unknown'}
                                  </span>
                                </div>
                              </div>

                              {/* Personal Address */}
                              <div className="pt-2.5 mt-2.5 border-t border-slate-100 text-[11px]">
                                <span className="text-slate-400 block text-[10px]">વ્યક્તિગત સરનામું (Address):</span>
                                <span className="text-slate-700 line-clamp-2">
                                  {m.address || family.address || '-'}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* TAB 3: DIGITAL ID CARD */}
          {activeTab === 'id_card' && (
            <div className="space-y-6">
              <div className="border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">ડિજિટલ સભ્ય ઓળખપત્ર (Digital Member Card)</h3>
                <p className="text-slate-500">આ કાર્ડ સમાજના કાર્યક્રમો અને વાર્ષિક સભામાં પ્રવેશ માટે માન્ય છે.</p>
              </div>

              {/* Identity Card Layout */}
              <div className="max-w-md mx-auto rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-white p-6 shadow-elevated border-2 border-gold-400 relative overflow-hidden space-y-4">
                {/* Header Strip */}
                <div className="flex items-center justify-between border-b border-gold-500/40 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-white p-0.5 flex items-center justify-center overflow-hidden border border-gold-400/60 shrink-0">
                      <img
                        src="/logo.jpg"
                        alt="Trust Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gold-300">ઝાલાવાડી સઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત</h4>
                      <p className="text-[10px] text-slate-400">સભ્ય ડિજિટલ ઓળખપત્ર</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-medium text-gold-400 px-2 py-0.5 rounded bg-navy-900 border border-gold-500/30 truncate max-w-[170px]" title={user?.email || member.email}>
                    {user?.email || member.email}
                  </span>
                </div>

                {/* Member Details */}
                <div className="flex items-start gap-4 pt-1">
                  <img
                    src={getMemberAvatar(member)}
                    alt=""
                    className="w-20 h-24 rounded-xl object-cover border-2 border-gold-400 shadow-sm shrink-0"
                  />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-sm text-white">{member.fullNameGujarati}</p>
                    <p className="text-slate-400 text-[11px]">{member.fullNameEnglish}</p>
                    <p><span className="text-slate-400">મૂળ ગામ:</span> <strong>{member.nativeVillage}</strong></p>
                    {member.kuldevi && (
                      <p><span className="text-slate-400">કુળદેવી:</span> <strong>{member.kuldevi}</strong></p>
                    )}
                    <p><span className="text-slate-400">બ્લડ ગ્રૂપ:</span> <strong className="text-red-400">{member.bloodGroup || 'B+'}</strong></p>
                    <p><span className="text-slate-400">વ્યવસાય:</span> <span>{member.profession || 'Business'}</span></p>
                  </div>
                </div>

                {/* Footer with QR Code */}
                <div className="pt-3 border-t border-navy-800 flex items-center justify-between">
                  <div className="text-[10px] text-slate-400 leading-tight">
                    <p>સત્ર: ૨૦૨૬-૨૦૨૭</p>
                    <p>રજિસ્ટર્ડ ટ્રસ્ટ: GUJ/SND/F-19421</p>
                  </div>

                  <div className="w-12 h-12 bg-white p-1 rounded-lg">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=MEMBER:${encodeURIComponent(user?.email || member.email || '')}`}
                      alt="QR"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs"
                >
                  સભ્ય કાર્ડ પ્રિન્ટ કરો (Print Member Card)
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: PRIVACY SETTINGS */}
          {activeTab === 'privacy' && (
            <div className="space-y-5 text-xs">
              <div className="border-b pb-3">
                <h3 className="text-lg font-bold text-navy-950">પ્રાઇવસી અને સુરક્ષા સેટિંગ્સ</h3>
                <p className="text-slate-500">
                  ડિરેક્ટરીમાં અન્ય સભ્યો તમારી કઈ માહિતી જોઈ શકે તે અહીંથી નિયંત્રિત કરો.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">મોબાઇલ નંબર દર્શાવો</p>
                    <p className="text-slate-500 text-[11px]">માન્ય સભ્યોને ડિરેક્ટરીમાં મારો ફોન નંબર દેખાડવા સંમતિ</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profileData.privacySettings?.showPhone}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        privacySettings: { ...profileData.privacySettings, showPhone: e.target.checked },
                      })
                    }
                    className="w-5 h-5 rounded text-gold-600 focus:ring-gold-500"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">રહેઠાણનું સરનામું દર્શાવો</p>
                    <p className="text-slate-500 text-[11px]">માન્ય સભ્યોને મારું ઘરનું સરનામું દેખાડવા સંમતિ</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profileData.privacySettings?.showAddress}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        privacySettings: { ...profileData.privacySettings, showAddress: e.target.checked },
                      })
                    }
                    className="w-5 h-5 rounded text-gold-600 focus:ring-gold-500"
                  />
                </div>
              </div>

              <button
                onClick={handleProfileSubmit}
                className="px-6 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold hover:bg-navy-900 transition"
              >
                પ્રાઇવસી સેવ કરો
              </button>
            </div>
          )}

          {/* TAB 5: CHANGE PASSWORD */}
          {activeTab === 'password' && (() => {
            const strength = getPasswordStrength(passwordForm.newPassword);
            const hasMinLen = passwordForm.newPassword.length >= 6;
            const hasUpperLower = /[a-z]/.test(passwordForm.newPassword) && /[A-Z]/.test(passwordForm.newPassword);
            const hasNumber = /\d/.test(passwordForm.newPassword);
            const hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-]/.test(passwordForm.newPassword);

            return (
              <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs max-w-md">
                <div className="border-b border-outline-subtle pb-3">
                  <h3 className="font-headline text-lg font-bold text-primary">
                    {isGujarati ? 'પાસવર્ડ બદલો / સેટ કરો' : 'Set / Change Password'}
                  </h3>
                  <p className="text-on-surface-muted mt-0.5">
                    {isGujarati
                      ? 'હાલના પાસવર્ડ વગર સીધો નવો પાસવર્ડ સેટ કરો — જે ઈમેલ/મોબાઈલ લૉગિનમાં પણ ચાલશે.'
                      : 'Set a new password directly without needing your old password — works for standard login too.'}
                  </p>
                </div>

                <div>
                  <label className="block font-semibold text-primary mb-1.5">
                    {isGujarati ? 'નવો પાસવર્ડ (ઓછામાં ઓછા ૬ અક્ષર) *' : 'New Password (min 6 characters) *'}
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3.5 pr-10 min-h-[44px] text-sm rounded-xl border border-outline bg-background focus:outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-3 text-on-surface-muted hover:text-primary"
                      aria-label="Toggle password visibility"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {passwordForm.newPassword && (
                    <div className="mt-2.5 space-y-2 p-3 rounded-xl bg-surface-container border border-outline-subtle">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-on-surface-muted">
                          {isGujarati ? 'પાસવર્ડ મજબૂતી:' : 'Password Strength:'}
                        </span>
                        <span className={strength.textColor}>{strength.label}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1.5 rounded-full transition-colors ${
                              strength.score >= level ? strength.color : 'bg-outline-subtle'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[11px] pt-1">
                        <span className={hasMinLen ? 'text-success font-semibold' : 'text-on-surface-muted'}>
                          {hasMinLen ? '✓' : '•'} {isGujarati ? '૬+ અક્ષરો' : '6+ characters'}
                        </span>
                        <span className={hasUpperLower ? 'text-success font-semibold' : 'text-on-surface-muted'}>
                          {hasUpperLower ? '✓' : '•'} {isGujarati ? 'A-Z અને a-z' : 'Upper & lowercase'}
                        </span>
                        <span className={hasNumber ? 'text-success font-semibold' : 'text-on-surface-muted'}>
                          {hasNumber ? '✓' : '•'} {isGujarati ? 'નંબર (0-9)' : 'Number (0-9)'}
                        </span>
                        <span className={hasSpecial ? 'text-success font-semibold' : 'text-on-surface-muted'}>
                          {hasSpecial ? '✓' : '•'} {isGujarati ? 'ખાસ ચિહ્ન (@#$)' : 'Symbol (@#$)'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-semibold text-primary mb-1.5">
                    {isGujarati ? 'નવો પાસવર્ડ કન્ફર્મ કરો *' : 'Confirm New Password *'}
                  </label>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-3.5 min-h-[44px] text-sm rounded-xl border border-outline bg-background focus:outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 min-h-[46px] rounded-xl bg-primary text-on-primary font-bold text-sm hover:bg-maroon transition"
                >
                  {isGujarati ? 'પાસવર્ડ અપડેટ કરો' : 'Update Password'}
                </button>
              </form>
            );
          })()}
        </div>
      </div>

      {/* MODAL 1: EDIT FAMILY DETAILS (HEAD ONLY) */}
      {showEditFamilyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-elevated border border-gold-400 relative space-y-5 text-xs">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                <Home className="w-5 h-5 text-gold-600" />
                <h3 className="text-base font-bold text-navy-950">પરિવારની મૂળ વિગત બદલો</h3>
              </div>
              <button
                onClick={() => setShowEditFamilyModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-navy-950 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateFamilySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">વતન / મૂળ ગામ *</label>
                  <input
                    type="text"
                    required
                    value={familyEditForm.nativeVillage}
                    onChange={(e) => setFamilyEditForm({ ...familyEditForm, nativeVillage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">કુળદેવી (Kuldevi) *</label>
                  <input
                    type="text"
                    required
                    value={familyEditForm.kuldevi}
                    onChange={(e) => setFamilyEditForm({ ...familyEditForm, kuldevi: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">હાલનું શહેર *</label>
                  <input
                    type="text"
                    required
                    value={familyEditForm.currentCity}
                    onChange={(e) => setFamilyEditForm({ ...familyEditForm, currentCity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સંપર્ક ફોન નંબર</label>
                  <input
                    type="text"
                    value={familyEditForm.contactPhone}
                    onChange={(e) => setFamilyEditForm({ ...familyEditForm, contactPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  પરિવારના ઘરનું સરનામું (Family Home Address) *
                </label>
                <textarea
                  rows="3"
                  required
                  value={familyEditForm.address}
                  onChange={(e) => setFamilyEditForm({ ...familyEditForm, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                ></textarea>
                <span className="text-[10px] text-slate-400 mt-0.5 block">
                  * આ ફેરફાર પરિવારના તમામ સભ્યો માટે લાગુ થશે.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowEditFamilyModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition"
                >
                  રદ કરો
                </button>
                <button
                  type="submit"
                  disabled={submittingFamily}
                  className="px-5 py-2 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs hover:bg-navy-900 transition flex items-center gap-1.5 shadow-sm"
                >
                  {submittingFamily && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>સાચવો (Save Details)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD FAMILY MEMBER (8 DETAILS - HEAD ONLY) */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-elevated border border-gold-400 relative space-y-5 text-xs my-8">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                <Users className="w-5 h-5 text-gold-600" />
                <h3 className="text-base font-bold text-navy-950">+ પરિવારના નવા સભ્ય ઉમેરો</h3>
              </div>
              <button
                onClick={() => setShowAddMemberModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-navy-950 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMemberSubmit} className="space-y-4">
              {/* 1) પૂરું નામ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૧. સભ્યનું પૂરું નામ (ગુજરાતીમાં) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newMemberForm.fullNameGujarati}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, fullNameGujarati: e.target.value })}
                    placeholder="દા.ત. મીનાબેન સુથાર"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Full Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newMemberForm.fullNameEnglish}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, fullNameEnglish: e.target.value })}
                    placeholder="e.g. Minaben Suthar"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* 2) મુખ્ય સભ્ય સાથે સંબંધ & જાતિ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૨. મુખ્ય સભ્ય સાથે સંબંધ *
                  </label>
                  <select
                    value={newMemberForm.relationshipWithHead}
                    onChange={(e) => {
                      const rel = e.target.value;
                      let g = 'Male';
                      if (['પત્ની', 'પુત્રી', 'માતા', 'પુત્રવધૂ', 'પૌત્રી', 'ભાભી', 'બહેન'].includes(rel)) {
                        g = 'Female';
                      }
                      setNewMemberForm({ ...newMemberForm, relationshipWithHead: rel, gender: g });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white font-medium"
                  >
                    <option value="પત્ની">પત્ની (Wife)</option>
                    <option value="પુત્ર">પુત્ર (Son)</option>
                    <option value="પુત્રી">પુત્રી (Daughter)</option>
                    <option value="પિતા">પિતા (Father)</option>
                    <option value="માતા">માતા (Mother)</option>
                    <option value="પુત્રવધૂ">પુત્રવધૂ (Daughter-in-law)</option>
                    <option value="પૌત્ર">પૌત્ર (Grandson)</option>
                    <option value="પૌત્રી">પૌત્રી (Granddaughter)</option>
                    <option value="ભાઈ">ભાઈ (Brother)</option>
                    <option value="ભાભી">ભાભી (Sister-in-law)</option>
                    <option value="અન્ય">અન્ય (Other)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">જાતિ (Gender) *</label>
                  <select
                    value={newMemberForm.gender}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, gender: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="Female">મહિલા (Female)</option>
                    <option value="Male">પુરુષ (Male)</option>
                    <option value="Other">અન્ય (Other)</option>
                  </select>
                </div>
              </div>

              {/* 3) જન્મ તારીખ / ઉંમર (Not mandatory) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૩. જન્મ તારીખ (DOB - વૈકલ્પિક)
                  </label>
                  <input
                    type="date"
                    value={newMemberForm.dob}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, dob: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ઉંમર (Age - વર્ષમાં)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={newMemberForm.age}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, age: e.target.value })}
                    placeholder="દા.ત. 38"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* 4) મોસાળ અટક OR પિયર અટક */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ૪. મોસાળ અટક અથવા પિયર અટક (પત્ની માટે)
                </label>
                <input
                  type="text"
                  value={newMemberForm.mosalAtak}
                  onChange={(e) => setNewMemberForm({ ...newMemberForm, mosalAtak: e.target.value })}
                  placeholder="દા.ત. પરમાર, ગોહિલ, ચાવડા..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              {/* 5) અભ્યાસ & 6) હાલની પ્રવૃત્તિ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૫. અભ્યાસ (Education)
                  </label>
                  <input
                    type="text"
                    value={newMemberForm.education}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, education: e.target.value })}
                    placeholder="દા.ત. Graduate, 12th, B.Com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૬. હાલની પ્રવૃત્તિ (Occupation)
                  </label>
                  <input
                    type="text"
                    value={newMemberForm.profession}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, profession: e.target.value })}
                    placeholder="દા.ત. ગૃહિણી, અભ્યાસ, નોકરી, વેપાર"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              {/* 7) વૈવાહિક દરજ્જો & 8) બ્લડ ગ્રૂપ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૭. વૈવાહિક દરજ્જો (Marital Status) *
                  </label>
                  <select
                    value={newMemberForm.maritalStatus}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, maritalStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="પરિણીત">પરિણીત (Married)</option>
                    <option value="અપરિણીત">અપરિણીત (Unmarried)</option>
                    <option value="સગાઈ થયેલ">સગાઈ થયેલ (Engaged)</option>
                    <option value="વિધુર/વિધવા">વિધુર / વિધવા (Widowed)</option>
                    <option value="છૂટાછેડા">છૂટાછેડા (Divorced)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    ૮. બ્લડ ગ્રૂપ (Blood Group)
                  </label>
                  <select
                    value={newMemberForm.bloodGroup}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="Unknown">ખબર નથી</option>
                  </select>
                </div>
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">મોબાઇલ નંબર (જો અલગ હોય તો)</label>
                <input
                  type="text"
                  value={newMemberForm.phone}
                  onChange={(e) => setNewMemberForm({ ...newMemberForm, phone: e.target.value })}
                  placeholder="+91..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              {/* Address (Individual) */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-xs">વ્યક્તિગત સરનામું (Personal Address)</span>
                  <label className="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-navy-950">
                    <input
                      type="checkbox"
                      checked={newMemberForm.sameAddress}
                      onChange={(e) => setNewMemberForm({ ...newMemberForm, sameAddress: e.target.checked })}
                      className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500"
                    />
                    <span>પરિવારના ઘરનું જ સરનામું વાપરો</span>
                  </label>
                </div>

                {!newMemberForm.sameAddress && (
                  <textarea
                    rows="2"
                    value={newMemberForm.address}
                    onChange={(e) => setNewMemberForm({ ...newMemberForm, address: e.target.value })}
                    placeholder="આ સભ્યનું વ્યક્તિગત સરનામું..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  ></textarea>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition"
                >
                  રદ કરો
                </button>
                <button
                  type="submit"
                  disabled={submittingFamily}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-400 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-extrabold text-xs transition flex items-center gap-1.5 shadow-sm"
                >
                  {submittingFamily && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>+ સભ્ય ઉમેરો (Add Member)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
