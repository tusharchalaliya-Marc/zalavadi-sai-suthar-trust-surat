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
    <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-section-sm sm:py-section-lg space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block px-gutter-md py-gutter-xs rounded-full bg-sand-tint text-on-sand-tint border border-outline font-label text-label-sm uppercase tracking-wider">
          {t('contact')}
        </span>
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary">
          {isGujarati ? 'સમાજ કાર્યાલય સંપર્ક અને રજૂઆત' : 'Contact Society Bhavan & Administration'}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          {isGujarati
            ? 'કોઈપણ પૂછપરછ, સૂચન અથવા સેવાકીય સહાયતા માટે અમારો સંપર્ક કરો.'
            : 'Reach out to our committee for inquiries, grievance submissions, or community services.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Contact Info & Committee Office */}
        <div className="lg:col-span-5 space-y-gutter-lg">
          <div className="bg-primary text-on-primary rounded p-gutter-lg sm:p-gutter-xl space-y-5 border border-outline">
            <h3 className="font-headline text-title-lg text-on-primary">
              {isGujarati ? 'ઝાલાવાડી સાઈ સુથાર સમાજ ભવન સુરત' : 'Zalavadi Sai Suthar Samaj Bhavan Surat'}
            </h3>

            <div className="space-y-4 font-body text-body-md text-on-primary/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sand shrink-0 mt-1" />
                <span>
                  ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ કાર્યાલય, સુરત, ગુજરાત, ભારત.
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sand shrink-0" />
                <span className="tabular-nums">+91 98250 12345</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sand shrink-0" />
                <span className="break-all">contact@zalawadisuthartrust.org</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sand shrink-0 mt-1" />
                <span>
                  <strong>કાર્યાલય સમય:</strong> સોમવાર થી શનિવાર: સવારે ૯:૩૦ થી સાંજે ૬:૩૦
                </span>
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-outline/25">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-md text-sand hover:text-on-primary underline"
              >
                <span>{isGujarati ? 'ગૂગલ મેપ પર ડિરેક્શન જુઓ' : 'View Directions on Google Maps'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Key Office Bearers Quick Card */}
          <div className="bg-surface rounded p-gutter-lg border border-outline space-y-3 font-body text-label-md">
            <h4 className="font-headline text-title-md text-primary uppercase tracking-wider">મુખ્ય સંપર્ક અગ્રણીઓ</h4>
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
