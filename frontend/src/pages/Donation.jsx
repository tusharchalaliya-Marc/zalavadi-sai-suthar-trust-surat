import React, { useState, useEffect } from 'react';
import {
  Heart,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Download,
  Search,
  Sparkles,
  Award,
  QrCode,
  CreditCard,
  Building,
  Send
} from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useNotification } from '../context/NotificationContext';

export default function Donation() {
  const { t, isGujarati } = useLanguage();
  const { success, error } = useNotification();

  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Online donation form state
  const [formData, setFormData] = useState({
    donorNameGujarati: '',
    donorNameEnglish: '',
    village: '',
    amount: '',
    purpose: 'general_fund',
    paymentMethod: 'upi',
    transactionReference: '',
    isAnonymous: false,
    displayInHonorRoll: true,
    notes: '',
  });

  const [receiptResult, setReceiptResult] = useState(null);

  useEffect(() => {
    // Fetch honor roll donations
    api.get('/donations')
      .then(res => {
        if (res.success && res.donations) {
          setDonations(res.donations);
        }
      })
      .catch(console.error);

    // Fetch campaigns stats
    api.get('/donations/stats')
      .then(res => {
        if (res.success) {
          setStats(res);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('samastgujarati@sbi');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitDonation = async (e) => {
    e.preventDefault();
    if (!formData.donorNameEnglish || !formData.amount || !formData.village) {
      error(isGujarati ? 'દાતાનું નામ, રકમ અને ગામ જરૂરી છે' : 'Donor name, amount, and village required');
      return;
    }

    try {
      const res = await api.post('/donations', formData);
      if (res.success) {
        success(res.message);
        setReceiptResult(res);
        // Refresh donations list
        api.get('/donations').then(r => r.success && setDonations(r.donations));
      }
    } catch (err) {
      error(err.message || 'Donation submission failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1.5 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
          {t('donations')} • સેવા પરમો ધર્મ:
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950">
          {isGujarati ? 'સમાજ સેવા યોજનાઓ અને દાન ફંડ' : 'Community Welfare & Donation Funds'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {isGujarati
            ? 'આપનું દરેક દાન સમાજના વિકાસ, વિદ્યાર્થી શિક્ષણ સહાય અને તબીબી રાહત માટે વપરાય છે.'
            : 'Your contribution transparently empowers student education, medical relief, and community hall expansion.'}
        </p>
      </div>

      {/* 1. Campaign Goals & Progress Cards (Real Data from DB) */}
      {(() => {
        const verified = donations.filter(d => d.status === 'verified');
        const getSum = (purposeKey) =>
          verified
            .filter(d => d.purpose === purposeKey)
            .reduce((acc, d) => acc + (Number(d.amount) || 0), 0);

        const campaigns = [
          {
            title: 'સમાજ ભવન ફેઝ-૨',
            amount: getSum('temple_bhavan'),
            target: 5000000,
            targetLabel: '₹ ૫૦ લાખ',
            colorText: 'text-gold-600',
            barBg: 'bg-gold-500',
            Icon: Building,
          },
          {
            title: 'શિક્ષણ સહાય ફંડ',
            amount: getSum('education_aid'),
            target: 1500000,
            targetLabel: '₹ ૧૫ લાખ',
            colorText: 'text-blue-600',
            barBg: 'bg-blue-600',
            Icon: Award,
          },
          {
            title: 'તબીબી રાહત ફંડ',
            amount: getSum('medical_fund'),
            target: 1000000,
            targetLabel: '₹ ૧૦ લાખ',
            colorText: 'text-red-600',
            barBg: 'bg-red-500',
            Icon: Heart,
          },
          {
            title: 'ગૌ સેવા & અન્નક્ષેત્ર',
            amount: getSum('gau_seva'),
            target: 500000,
            targetLabel: '₹ ૫ લાખ',
            colorText: 'text-emerald-600',
            barBg: 'bg-emerald-600',
            Icon: Sparkles,
          },
        ];

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaigns.map((c, idx) => {
              const pct = Math.min(100, Math.round((c.amount / c.target) * 100));
              const Icon = c.Icon;
              return (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft space-y-3">
                  <div className={`flex items-center justify-between text-xs ${c.colorText} font-bold uppercase`}>
                    <span>{c.title}</span>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-extrabold text-navy-950">
                    ₹ {c.amount.toLocaleString('en-IN')}
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className={`${c.barBg} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }}></div>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    લક્ષ્યાંક: {c.targetLabel} • {pct}% પૂર્ણ
                  </p>
                </div>
              );
            })}
          </div>
        );
      })()}

      {/* 2. Bank Details & Online Donation Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Bank Transfer & UPI QR Card */}
        <div className="lg:col-span-5 bg-navy-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-elevated border-2 border-gold-500">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
              બેંક ખાતા વિગત (Official Bank Account)
            </span>
            <h3 className="text-xl font-bold text-white">ZALAVADI SAI SUTHAR CHARITABLE TRUST SURAT</h3>
            <p className="text-xs text-emerald-400 font-semibold">ઇન્કમ ટેક્સ 80G કરમુક્તિ માન્ય</p>
          </div>

          <div className="space-y-3 text-xs bg-navy-900/90 p-4 rounded-2xl border border-navy-800">
            <p><span className="text-slate-400">બેંકનું નામ:</span> <strong className="text-white">State Bank of India</strong></p>
            <p><span className="text-slate-400">ખાતા નંબર:</span> <strong className="text-gold-400 font-mono text-sm">50200084729184</strong></p>
            <p><span className="text-slate-400">IFSC કોડ:</span> <strong className="text-white font-mono">SBIN0001234</strong></p>
            <p><span className="text-slate-400">શાખા:</span> <strong className="text-white">Main Branch, Gujarat</strong></p>
          </div>

          {/* UPI QR & ID */}
          <div className="p-4 rounded-2xl bg-white text-navy-950 text-center space-y-3 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Scan to Pay (GPay / PhonePe / Paytm)
            </p>
            <div className="w-40 h-40 mx-auto rounded-xl border-2 border-slate-200 p-1 bg-white">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=samastgujarati@sbi&pn=SamajTrust"
                alt="UPI QR"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <span className="text-xs font-mono font-bold text-navy-950">samastgujarati@sbi</span>
              <button
                onClick={handleCopyUPI}
                className="p-1 rounded text-slate-500 hover:text-navy-950 transition"
                title="Copy UPI"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Donation Submission & Receipt Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft space-y-5">
          <div className="border-b pb-3">
            <h3 className="text-xl font-bold text-navy-950">
              {isGujarati ? 'ઓનલાઇન દાન નોંધણી & ડિજિટલ રસીદ' : 'Record Donation & Get Digital Receipt'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              બેંક ટ્રાન્સફર અથવા UPI થી ચૂકવણી કર્યા બાદ તમારી વિગત અહીં ભરી ડિજિટલ રસીદ મેળવો.
            </p>
          </div>

          {receiptResult ? (
            <div className="space-y-4 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-emerald-950">દાન સ્વીકાર બદલ આભાર!</h4>
              <p className="text-xs text-slate-600">
                આપનું ઉદાર દાન સમાજ સેવા ટ્રસ્ટમાં સફળતાપૂર્વક નોંધાઈ ગયું છે.
              </p>

              <div className="p-4 rounded-xl bg-white border border-emerald-200 text-xs font-mono text-center space-y-1">
                <p className="text-slate-400">અધિકૃત રસીદ નંબર (Official Receipt No)</p>
                <p className="text-xl font-bold text-navy-950">{receiptResult.receiptNumber}</p>
                <p className="text-xs text-emerald-700 font-semibold">રકમ: ₹ {formData.amount}</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => alert(`Receipt #${receiptResult.receiptNumber} downloaded!`)}
                  className="px-4 py-2 rounded-xl bg-navy-950 text-gold-400 font-bold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>રસીદ ડાઉનલોડ કરો (PDF)</span>
                </button>
                <button
                  onClick={() => setReceiptResult(null)}
                  className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold text-xs"
                >
                  નવું દાન નોંધાવો
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitDonation} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">દાતાનું નામ (ગુજરાતીમાં)</label>
                  <input
                    type="text"
                    value={formData.donorNameGujarati}
                    onChange={(e) => setFormData({ ...formData, donorNameGujarati: e.target.value })}
                    placeholder="દા.ત. શ્રી રમેશભાઈ પટેલ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">દાતાનું નામ (English) *</label>
                  <input
                    type="text"
                    required
                    value={formData.donorNameEnglish}
                    onChange={(e) => setFormData({ ...formData, donorNameEnglish: e.target.value })}
                    placeholder="e.g. Rameshbhai Patel"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">મૂળ ગામ / શહેર *</label>
                  <input
                    type="text"
                    required
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                    placeholder="દા.ત. સુરત અથવા અમરેલી"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">દાન રકમ (₹) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="₹ ૫,૦૦૦"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">દાનનો હેતુ (Purpose)</label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="temple_bhavan">સમાજ ભવન નિર્માણ</option>
                    <option value="education_aid">વિદ્યાર્થી શિક્ષણ સહાય ફંડ</option>
                    <option value="medical_fund">તબીબી રાહત ફંડ</option>
                    <option value="gau_seva">ગૌ સેવા & અન્નક્ષેત્ર</option>
                    <option value="general_fund">સામાન્ય કલ્યાણ ફંડ</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ચૂકવણી પદ્ધતિ (Method)</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="upi">UPI / QR (GPay, PhonePe)</option>
                    <option value="bank_transfer">બેંક ટ્રાન્સફર (NEFT / RTGS)</option>
                    <option value="cash">રોકડ (સમાજ કાર્યાલય ખાતે)</option>
                    <option value="cheque">ચેક / ડ્રાફ્ટ</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ટ્રાન્ઝેક્શન સંદર્ભ નં (UTR / Ref ID)</label>
                <input
                  type="text"
                  value={formData.transactionReference}
                  onChange={(e) => setFormData({ ...formData, transactionReference: e.target.value })}
                  placeholder="UPI Ref ID અથવા બેંક UTR નંબર..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="honorRollCheck"
                  checked={formData.displayInHonorRoll}
                  onChange={(e) => setFormData({ ...formData, displayInHonorRoll: e.target.checked })}
                  className="rounded text-gold-600 focus:ring-gold-500"
                />
                <label htmlFor="honorRollCheck" className="text-slate-600 cursor-pointer">
                  મુખ્ય દાતાઓની યાદી (Honor Roll) માં મારું નામ જાહેર કરવા સંમતિ આપું છું.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gold-400 text-navy-950 font-bold hover:bg-gold-300 transition text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Heart className="w-4 h-4 text-red-600 fill-red-600" />
                <span>દાન નોંધાવો & રસીદ મેળવો</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 3. Donors Honor Roll Table (દાતાઓની યાદી) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft space-y-5">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h3 className="text-xl font-bold text-navy-950">
              {isGujarati ? 'મુખ્ય દાતાશ્રીઓની યાદી (Donors Honor Roll)' : 'Donors Honor Roll'}
            </h3>
            <p className="text-xs text-slate-500">સમાજ વિકાસમાં અમૂલ્ય યોગદાન આપનાર શ્રેષ્ઠીઓ</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-100 text-gold-900">
            {donations.length} દાતાઓ
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 px-3">રસીદ નં</th>
                <th className="pb-3 px-3">દાતાશ્રીનું નામ</th>
                <th className="pb-3 px-3">મૂળ ગામ</th>
                <th className="pb-3 px-3">હેતુ</th>
                <th className="pb-3 px-3">તારીખ</th>
                <th className="pb-3 px-3 text-right">રકમ (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {donations.map((d, i) => (
                <tr key={d._id || i} className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-mono text-slate-500">{d.receiptNumber}</td>
                  <td className="py-3 px-3 font-bold text-navy-950">{d.donorNameGujarati}</td>
                  <td className="py-3 px-3 text-slate-600">{d.village}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">
                      {d.purpose}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500">{d.receiptDate}</td>
                  <td className="py-3 px-3 font-bold text-navy-950 text-right">
                    ₹ {Number(d.amount).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
