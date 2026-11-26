import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Award,
  Trophy,
  BookOpen,
  Medal,
  Plus,
  Send,
  CheckCircle2,
  Calendar,
  Building,
  ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export default function Education() {
  const { t, isGujarati } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { success, error } = useNotification();

  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Submit achievement modal state
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    nativeVillage: '',
    category: 'board_topper',
    title: '',
    details: '',
    year: '2025-2026',
    marksOrRank: '',
    institution: '',
  });

  const fetchAchievements = () => {
    setLoading(true);
    api.get('/education')
      .then(res => {
        if (res.success && res.achievements) {
          setAchievements(res.achievements);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  const handleSubmitAchievement = async (e) => {
    e.preventDefault();
    if (!formData.studentName || !formData.title) {
      error(isGujarati ? 'વિદ્યાર્થીનું નામ અને સિદ્ધિ શીર્ષક જરૂરી છે' : 'Student name and achievement title required');
      return;
    }

    try {
      const res = await api.post('/education', formData);
      if (res.success) {
        success(res.message);
        setIsSubmitModalOpen(false);
        setFormData({
          studentName: '',
          fatherName: '',
          nativeVillage: '',
          category: 'board_topper',
          title: '',
          details: '',
          year: '2025-2026',
          marksOrRank: '',
          institution: '',
        });
        fetchAchievements();
      }
    } catch (err) {
      error(err.message || 'Submission failed');
    }
  };

  const categories = [
    { id: 'all', label: isGujarati ? 'બધી સિદ્ધિઓ' : 'All Achievements' },
    { id: 'board_topper', label: isGujarati ? 'બોર્ડ ટોપર્સ (૧૦/૧૨)' : 'Board Toppers' },
    { id: 'competitive_exam', label: isGujarati ? 'UPSC / GPSC સરકારી સેવા' : 'Govt Exams' },
    { id: 'degree', label: isGujarati ? 'ડિગ્રી & ગોલ્ડ મેડલિસ્ટ' : 'Degree Honors' },
    { id: 'sports', label: isGujarati ? 'રમતગમત (Sports)' : 'Sports & Arts' },
  ];

  const filtered = selectedCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
            {t('education')}
          </span>
          <h1 className="text-3xl font-extrabold text-navy-950 mt-1">
            {isGujarati ? 'શિક્ષણ અને તેજસ્વી તારલા સન્માન' : 'Education & Student Achievements'}
          </h1>
          <p className="text-sm text-slate-500">
            {isGujarati
              ? 'સમાજના ગૌરવરૂપ તેજસ્વી વિદ્યાર્થીઓ અને સરકારી/સ્પર્ધાત્મક પરીક્ષા સિદ્ધિઓ'
              : 'Celebrating academic excellence, competitive exam rankers, and scholarships.'}
          </p>
        </div>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              error(isGujarati ? 'સિદ્ધિ નોંધાવવા માટે કૃપા કરી લૉગિન કરો' : 'Please log in to submit an achievement');
              return;
            }
            setIsSubmitModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-navy-950 text-gold-400 hover:bg-navy-900 transition shadow-card"
        >
          <Plus className="w-4 h-4" />
          <span>{isGujarati ? 'સિદ્ધિ / સન્માન ફોર્મ સબમિટ કરો' : 'Submit Achievement'}</span>
        </button>
      </div>

      {/* Scholarship Highlight Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-navy-900 to-navy-950 text-white rounded-3xl p-8 sm:p-10 border border-blue-800 shadow-elevated relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold">
              <Award className="w-3.5 h-3.5 text-gold-400" />
              <span>{isGujarati ? 'સમાજ સ્કોલરશિપ યોજના ૨૦૨૬-૨૭' : 'Samaj Scholarship Scheme 2026-27'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {isGujarati ? 'મેડિકલ, એન્જિનિયરિંગ અને વિદેશ અભ્યાસ શિક્ષણ સહાય' : 'Higher Education Financial Aid & Mentorship'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {isGujarati
                ? 'જરૂરિયાતમંદ તેજસ્વી દીકરા-દીકરીઓ માટે વાર્ષિક ₹ ૨૫ લાખ સુધીનું શિક્ષણ સહાય ફંડ. ઓનલાઇન ફોર્મ ભરીને લાભ મેળવી શકો છો.'
                : 'Annual scholarship fund of ₹ 25 Lakhs supporting deserving students pursuing professional degrees in India and abroad.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center lg:justify-end">
            <button
              onClick={() => alert(isGujarati ? 'સ્કોલરશિપ અરજી ફોર્મ ડાઉનલોડ થયું!' : 'Scholarship guide downloaded!')}
              className="px-6 py-3.5 rounded-xl font-bold text-navy-950 bg-gold-400 hover:bg-gold-300 transition text-sm shadow-md"
            >
              {isGujarati ? 'સ્કોલરશિપ નિયમો & ફોર્મ' : 'Scholarship Rules & Form'}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              selectedCategory === c.id
                ? 'bg-navy-950 text-gold-400 shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Achievements Cards Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-medium">{t('loading')}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-soft">
          <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-navy-950">{isGujarati ? 'આ કેટેગરીમાં કોઈ રેકોર્ડ નથી' : 'No records found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div
              key={item._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card hover-lift flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gold-100 text-gold-900 uppercase">
                    {item.year || '2025-2026'}
                  </span>
                  <span className="text-xs font-bold text-navy-950 bg-navy-50 px-2 py-0.5 rounded-lg">
                    {item.marksOrRank || 'Honored'}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-gold-600 flex items-center justify-center shrink-0 border border-gold-200">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-navy-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      {item.studentName}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {item.details}
                </p>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                  {item.institution && (
                    <div className="flex items-center gap-1.5 truncate">
                      <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.institution}</span>
                    </div>
                  )}
                  {item.nativeVillage && (
                    <p>
                      <strong>{t('village')}:</strong> {item.nativeVillage}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Submit Achievement Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-elevated">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-navy-950">
                {isGujarati ? 'તેજસ્વી વિદ્યાર્થી સિદ્ધિ ફોર્મ' : 'Submit Achievement'}
              </h3>
              <button onClick={() => setIsSubmitModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleSubmitAchievement} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">વિદ્યાર્થીનું પૂરું નામ *</label>
                <input
                  type="text"
                  required
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  placeholder="દા.ત. ચિ. પાર્થ રાજેશભાઈ પટેલ"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">પિતાનું નામ</label>
                  <input
                    type="text"
                    value={formData.fatherName}
                    onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">મૂળ ગામ</label>
                  <input
                    type="text"
                    value={formData.nativeVillage}
                    onChange={(e) => setFormData({ ...formData, nativeVillage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">કેટેગરી</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="board_topper">બોર્ડ ટોપર (૧૦ / ૧૨)</option>
                  <option value="competitive_exam">સ્પર્ધાત્મક પરીક્ષા (UPSC / GPSC)</option>
                  <option value="degree">ડિગ્રી / ગોલ્ડ મેડલ</option>
                  <option value="sports">રમતગમત / એવોર્ડ</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">સિદ્ધિ શીર્ષક *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="દા.ત. GSEB ધોરણ ૧૨ વિજ્ઞાન - ૯૮% (સુરત ફર્સ્ટ)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">માર્ક્સ / રેન્ક</label>
                  <input
                    type="text"
                    value={formData.marksOrRank}
                    onChange={(e) => setFormData({ ...formData, marksOrRank: e.target.value })}
                    placeholder="દા.ત. 98.4% અથવા AIR 84"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">શાળા / કોલેજ / સંસ્થા</label>
                  <input
                    type="text"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="દા.ત. IIT રૂરકી / GSEB"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">વિગતવાર વર્ણન</label>
                <textarea
                  rows="3"
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="સિદ્ધિ અંગે ટૂંકમાં વિગત લખો..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-navy-950 bg-gold-400 hover:bg-gold-300 font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('submit')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
