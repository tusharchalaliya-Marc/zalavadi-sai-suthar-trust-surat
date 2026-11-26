import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';

export default function Contact() {
  const { t, isGujarati } = useLanguage();
  const { success, error } = useNotification();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      error(isGujarati ? 'કૃપા કરી તમામ ફરજિયાત ખાના ભરો' : 'Please fill all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/contact', formData);
      if (res.success) {
        success(res.message);
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      error(err.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1.5 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
          {t('contact')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950">
          {isGujarati ? 'સમાજ કાર્યાલય સંપર્ક અને રજૂઆત' : 'Contact Society Bhavan & Administration'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {isGujarati
            ? 'કોઈપણ પૂછપરછ, સૂચન અથવા સેવાકીય સહાયતા માટે અમારો સંપર્ક કરો.'
            : 'Reach out to our committee for inquiries, grievance submissions, or community services.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Info & Committee Office */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-navy-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-elevated border-t-4 border-gold-500">
            <h3 className="text-xl font-bold text-white">
              {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર સમાજ ભવન સુરત' : 'Zalavadi Sai Suthar Samaj Bhavan Surat'}
            </h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ કાર્યાલય, સુરત, ગુજરાત, ભારત.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <span>+91 79 2685 4321 / +91 98250 12345</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                <span>info@samastgujarati.org</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  <strong>કાર્યાલય સમય:</strong> સોમવાર થી શનિવાર: સવારે ૯:૩૦ થી સાંજે ૬:૩૦ (રવિવારે પૂર્વ મંજૂરીથી)
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-navy-800">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 underline font-semibold"
              >
                <span>ગૂગલ મેપ પર ડિરેક્શન જુઓ</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Key Office Bearers Quick Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-3 text-xs">
            <h4 className="font-bold text-sm text-navy-950 uppercase tracking-wider">મુખ્ય સંપર્ક અગ્રણીઓ</h4>
            <div className="divide-y divide-slate-100">
              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">શ્રી કાંતિભાઈ ડી. પટેલ</p>
                  <p className="text-slate-500 text-[11px]">પ્રમુખશ્રી</p>
                </div>
                <span className="font-mono text-slate-700">+91 98250 11223</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900">એડવોકેટ હરેશભાઈ જી. મહેતા</p>
                  <p className="text-slate-500 text-[11px]">મહામંત્રીશ્રી</p>
                </div>
                <span className="font-mono text-slate-700">+91 98252 33445</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-navy-950">આપનો સંદેશ પ્રાપ્ત થયો છે!</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                અમારી કારોબારી સમિતિના પ્રતિનિધિ ટૂંક સમયમાં આપનો સંપર્ક કરશે.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs"
              >
                બીજો સંદેશ મોકલો
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <h3 className="text-xl font-bold text-navy-950 border-b pb-3">
                {isGujarati ? 'ઓનલાઇન સંપર્ક અને રજૂઆત ફોર્મ' : 'Online Inquiry & Suggestion Form'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">આપનું નામ *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="દા.ત. રાજેશભાઈ પટેલ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ઈમેલ એડ્રેસ *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સંપર્ક ફોન નંબર</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98250..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">વિષય (Subject) *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="દા.ત. સભ્ય નોંધણી બાબત / સ્કોલરશિપ પૂછપરછ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">આપનો સંદેશ / રજૂઆત *</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="અહીં આપનો વિગતવાર સંદેશ લખો..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm hover:bg-navy-900 transition flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? t('loading') : t('submit')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
