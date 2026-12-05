import React, { useState, useEffect } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Search,
  CheckCircle2,
  Ticket,
  ChevronRight,
  ShieldCheck,
  Send
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export default function Events() {
  const { t, isGujarati } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const { success, error } = useNotification();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Event Registration Modal
  const [selectedEventForRegister, setSelectedEventForRegister] = useState(null);
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    ticketsCount: 1,
  });
  const [registrationReceipt, setRegistrationReceipt] = useState(null);

  const fetchEvents = () => {
    setLoading(true);
    api.get('/events', {
      status: activeTab,
      category: selectedCategory,
    })
      .then(res => {
        if (res.success && res.events) {
          setEvents(res.events);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEvents();
  }, [activeTab, selectedCategory]);

  const handleOpenRegister = (event) => {
    setSelectedEventForRegister(event);
    setRegistrationReceipt(null);
    setRegForm({
      name: user?.memberProfile?.fullNameGujarati || '',
      phone: user?.memberProfile?.phone || '',
      email: user?.email || '',
      ticketsCount: 2,
    });
  };

  const handleSubmitRegistration = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.phone) {
      error(isGujarati ? 'નામ અને ફોન નંબર જરૂરી છે' : 'Name and phone required');
      return;
    }

    try {
      const res = await api.post(`/events/${selectedEventForRegister._id}/register`, regForm);
      if (res.success) {
        success(res.message);
        setRegistrationReceipt(res);
        fetchEvents();
      }
    } catch (err) {
      error(err.message || 'Registration failed');
    }
  };

  const categories = [
    { id: '', label: isGujarati ? 'બધા કાર્યક્રમો' : 'All Categories' },
    { id: 'cultural', label: isGujarati ? 'સાંસ્કૃતિક & સ્નેહ મિલન' : 'Cultural' },
    { id: 'sports', label: isGujarati ? 'રમતગમત (Sports)' : 'Sports' },
    { id: 'medical', label: isGujarati ? 'મેડિકલ & રક્તદાન કેમ્પ' : 'Medical Camp' },
    { id: 'agm', label: isGujarati ? 'વાર્ષિક સાધારણ સભા (AGM)' : 'AGM' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-subtle pb-6">
        <div>
          <span className="px-3 py-1 rounded bg-sand-tint text-primary text-xs font-bold uppercase tracking-wider border border-outline">
            {t('events')}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary mt-2">
            {isGujarati ? 'સમાજ કાર્યક્રમો અને મહોત્સવો' : 'Events & Programs'}
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            {isGujarati ? 'સમાજના આગામી ઉત્સવો, વાર્ષિક સભા અને સેવાકીય પ્રવૃત્તિઓ' : 'Community gatherings, sports tournaments, and annual meets.'}
          </p>
        </div>

        {/* Status Tabs: Upcoming vs Past */}
        <div className="flex items-center gap-2 bg-surface-container p-1 rounded border border-outline">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 min-h-[42px] rounded text-label-md font-semibold transition ${
              activeTab === 'upcoming' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:text-primary'
            }`}
          >
            {isGujarati ? 'આગામી કાર્યક્રમો' : 'Upcoming Events'}
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 min-h-[42px] rounded text-label-md font-semibold transition ${
              activeTab === 'completed' ? 'bg-primary text-on-primary' : 'text-on-surface-muted hover:text-primary'
            }`}
          >
            {isGujarati ? 'ભૂતકાળના કાર્યક્રમો' : 'Past Events'}
          </button>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-4 min-h-[42px] rounded text-label-md font-semibold transition ${
              selectedCategory === c.id
                ? 'bg-secondary text-on-secondary'
                : 'bg-surface text-on-surface-muted hover:bg-sand-tint hover:text-primary border border-outline'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="text-center py-20 text-on-surface-muted font-medium">{t('loading')}</div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded border border-outline">
          <Calendar className="w-12 h-12 text-outline mx-auto mb-2" />
          <p className="text-sm font-bold text-primary">{isGujarati ? 'આ શ્રેણીમાં કોઈ કાર્યક્રમ નથી' : 'No events found'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <div
              key={event._id}
              className="bg-surface rounded border border-outline overflow-hidden hover-lift flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={event.bannerImage}
                    alt={event.titleGujarati}
                    className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-navy-950/80 text-gold-400 border border-gold-400/40 uppercase">
                    {event.category}
                  </span>
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-navy-950 shadow-sm flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold-600" />
                    <span>{event.date}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-bold text-lg text-navy-950 leading-snug">
                    {isGujarati ? event.titleGujarati : event.titleEnglish}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {isGujarati ? event.descriptionGujarati : event.descriptionEnglish}
                  </p>

                  <div className="space-y-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
                    {event.time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{event.time}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>{event.venue}, {event.city}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                {event.status === 'upcoming' ? (
                  <button
                    onClick={() => handleOpenRegister(event)}
                    className="w-full py-3 px-4 rounded-xl bg-navy-950 text-gold-400 hover:bg-navy-900 font-bold text-xs transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{t('registerNow')} (Online Pass)</span>
                  </button>
                ) : (
                  <div className="py-2 text-center text-xs font-semibold text-slate-400 bg-slate-50 rounded-xl">
                    {isGujarati ? 'કાર્યક્રમ સંપન્ન થયેલ છે' : 'Event Completed'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event RSVP / Registration Modal */}
      {selectedEventForRegister && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 border border-slate-200 shadow-elevated">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-navy-950">
                કાર્યક્રમ નોંધણી & પ્રવેશ પાસ
              </h3>
              <button onClick={() => setSelectedEventForRegister(null)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            {registrationReceipt ? (
              <div className="space-y-4 text-center py-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-soft">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-emerald-950">નોંધણી સફળ રહી!</h4>
                <p className="text-xs text-slate-600">
                  આપનું રજિસ્ટ્રેશન સફળતાપૂર્વક નોંધાઈ ગયું છે. કૃપા કરી નીચે આપેલ રજિસ્ટ્રેશન કોડ સાચવી રાખો.
                </p>

                <div className="p-4 rounded-2xl bg-navy-950 text-white space-y-1 font-mono text-center">
                  <p className="text-xs text-slate-400">પાસ / રજિસ્ટ્રેશન કોડ</p>
                  <p className="text-xl font-bold text-gold-400">{registrationReceipt.registrationCode}</p>
                </div>

                <button
                  onClick={() => setSelectedEventForRegister(null)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs"
                >
                  બંધ કરો
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRegistration} className="space-y-4 text-xs">
                <div>
                  <p className="font-bold text-navy-950 text-sm">{selectedEventForRegister.titleGujarati}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">{selectedEventForRegister.date} • {selectedEventForRegister.venue}</p>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">આપનું પૂરું નામ *</label>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">સંપર્ક ફોન નંબર *</label>
                  <input
                    type="text"
                    required
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">પાસ સંખ્યા (પરિવાર સભ્યો)</label>
                  <select
                    value={regForm.ticketsCount}
                    onChange={(e) => setRegForm({ ...regForm, ticketsCount: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="1">૧ વ્યક્તિ (1 Pass)</option>
                    <option value="2">૨ વ્યક્તિ (2 Passes)</option>
                    <option value="3">૩ વ્યક્તિ (3 Passes)</option>
                    <option value="4">૪ વ્યક્તિ (4 Passes)</option>
                    <option value="5">૫ કે તેથી વધુ (5+ Family)</option>
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEventForRegister(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-semibold"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gold-400 text-navy-950 font-bold hover:bg-gold-300 transition"
                  >
                    કન્ફર્મ કરો
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
