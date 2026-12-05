import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Search,
  Filter,
  MapPin,
  Phone,
  Globe,
  MessageSquare,
  Plus,
  Send,
  Building,
  CheckCircle
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export default function Business() {
  const { t, isGujarati } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { success, error } = useNotification();

  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');

  // Add business modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    category: 'services',
    description: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    website: '',
    whatsapp: '',
  });

  const categories = [
    { id: '', label: isGujarati ? 'બધા વ્યવસાયો' : 'All Categories' },
    { id: 'diamond_jewellery', label: isGujarati ? 'ડાયમંડ & જ્વેલરી' : 'Diamonds & Jewellery' },
    { id: 'construction', label: isGujarati ? 'કન્સ્ટ્રક્શન & રિયલ એસ્ટેટ' : 'Construction' },
    { id: 'it', label: isGujarati ? 'આઇટી & સોફ્ટવેર' : 'IT & Software' },
    { id: 'agriculture', label: isGujarati ? 'કૃષિ & ડેરી પ્રોડક્ટ્સ' : 'Agriculture & Dairy' },
    { id: 'healthcare', label: isGujarati ? 'મેડિકલ & હોસ્પિટલ' : 'Healthcare' },
    { id: 'textiles', label: isGujarati ? 'ટેક્સટાઇલ્સ & ગારમેન્ટ્સ' : 'Textiles' },
    { id: 'services', label: isGujarati ? 'પ્રોફેશનલ સેવાઓ (CA/Legal)' : 'Services' },
  ];

  const fetchBusinesses = () => {
    setLoading(true);
    api.get('/businesses', { search, category, city })
      .then(res => {
        if (res.success && res.businesses) {
          setBusinesses(res.businesses);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBusinesses();
  }, [category]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBusinesses();
  };

  const handleAddBusiness = async (e) => {
    e.preventDefault();
    if (!formData.businessName || !formData.ownerName || !formData.phone) {
      error(isGujarati ? 'કૃપા કરી તમામ ફરજિયાત વિગતો ભરો' : 'Please fill all required fields');
      return;
    }

    try {
      const res = await api.post('/businesses', formData);
      if (res.success) {
        success(res.message);
        setIsModalOpen(false);
        setFormData({
          businessName: '',
          ownerName: '',
          category: 'services',
          description: '',
          address: '',
          city: '',
          phone: '',
          email: '',
          website: '',
          whatsapp: '',
        });
        fetchBusinesses();
      }
    } catch (err) {
      error(err.message || 'Error submitting business');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            {t('business')}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary mt-2">
            {isGujarati ? 'સમાજ વેપાર અને ઉદ્યોગ ડિરેક્ટરી' : 'Community Business Directory'}
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            {isGujarati
              ? 'સમાજના ઉદ્યોગપતિઓ, વેપારીઓ અને પ્રોફેશનલ્સનું નેટવર્કિંગ પ્લેટફોર્મ'
              : 'Connecting community entrepreneurs, manufacturers, and professionals.'}
          </p>
        </div>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              error(isGujarati ? 'વ્યવસાય નોંધણી માટે કૃપા કરી લૉગિન કરો' : 'Please log in to list your business');
              return;
            }
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded font-bold text-sm bg-primary text-on-primary hover:bg-maroon transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isGujarati ? 'મારો વ્યવસાય ઉમેરો' : 'Add My Business'}</span>
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-surface p-5 rounded border border-outline space-y-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 border-b border-outline-subtle pb-3">
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3.5 min-h-[40px] rounded text-label-md font-semibold transition ${
                category === c.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-background text-on-surface-muted hover:bg-sand-tint hover:text-primary border border-outline-subtle'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-on-surface-muted absolute left-3 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isGujarati ? 'વ્યવસાયનું નામ, માલિકનું નામ અથવા કીવર્ડ...' : 'Business name, owner, keyword...'}
              className="w-full pl-9 pr-3 min-h-[44px] text-sm rounded border border-outline bg-background focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[44px] px-6 rounded bg-primary text-on-primary font-bold text-sm hover:bg-maroon transition flex items-center justify-center gap-1.5"
          >
            <Search className="w-4 h-4" />
            <span>{t('search')}</span>
          </button>
        </form>
      </div>

      {/* Businesses Grid */}
      {loading ? (
        <div className="text-center py-20 text-on-surface-muted font-medium">{t('loading')}</div>
      ) : businesses.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded border border-outline">
          <Briefcase className="w-12 h-12 text-outline mx-auto mb-2" />
          <p className="text-sm font-bold text-primary">{isGujarati ? 'કોઈ વ્યવસાય મળ્યો નથી' : 'No businesses found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map(b => (
            <div
              key={b._id}
              className="bg-surface rounded border border-outline p-6 hover-lift flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3.5">
                  <img
                    src={b.logo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80'}
                    alt={b.businessName}
                    className="w-16 h-16 rounded object-cover border border-outline shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 uppercase tracking-wider">
                      {b.category}
                    </span>
                    <h3 className="font-bold text-base text-navy-950 mt-1 line-clamp-1">
                      {b.businessName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isGujarati ? 'સંચાલક:' : 'Owner:'} <strong className="text-slate-700">{b.ownerName}</strong>
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {b.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{b.address || b.city}</span>
                  </div>
                </div>
              </div>

              {/* Contact actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {b.phone && (
                  <a
                    href={`tel:${b.phone}`}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-navy-950 hover:text-gold-400 text-slate-700 text-xs font-bold transition flex items-center justify-center gap-1.5 border border-slate-200"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{b.phone}</span>
                  </a>
                )}

                {b.whatsapp && (
                  <a
                    href={`https://wa.me/${b.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition"
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}

                {b.website && (
                  <a
                    href={b.website}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition"
                    title="Website"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Business Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto border border-slate-200 shadow-elevated">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-navy-950">
                {isGujarati ? 'નવો વ્યવસાય ઉમેરો (Add Business)' : 'List Your Business'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddBusiness} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">કંપની / પેઢીનું નામ *</label>
                <input
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="દા.ત. શ્રીજી જ્વેલર્સ"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">માલિક / પાર્ટનરનું નામ *</label>
                  <input
                    type="text"
                    required
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">કેટેગરી</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="diamond_jewellery">ડાયમંડ & જ્વેલરી</option>
                    <option value="construction">કન્સ્ટ્રક્શન & બિલ્ડર્સ</option>
                    <option value="it">આઇટી & સોફ્ટવેર</option>
                    <option value="agriculture">કૃષિ & ડેરી</option>
                    <option value="healthcare">હોસ્પિટલ / ફાર્મા</option>
                    <option value="textiles">ટેક્સટાઇલ્સ</option>
                    <option value="services">પ્રોફેશનલ સર્વિસીસ</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સંપર્ક ફોન નંબર *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98250..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">શહેર *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ઓફિસ / દુકાનનું સરનામું</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">વેબસાઇટ / WhatsApp નંબર</label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="WhatsApp No."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">વ્યવસાય વર્ણન & સેવાઓ</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="તમારા ઉત્પાદનો અથવા સેવાઓ વિશે જણાવો..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
