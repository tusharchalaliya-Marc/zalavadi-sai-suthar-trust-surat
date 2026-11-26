import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { isGujarati } = useLanguage();

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-6">
      <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-400 font-serif">
        ૪૦૪
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">
          {isGujarati ? 'આ પેજ ઉપલબ્ધ નથી' : 'Page Not Found'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          {isGujarati
            ? 'તમે જે પેજ શોધી રહ્યા છો તે ખસેડવામાં આવ્યું છે અથવા તેનું સરનામું બદલાઈ ગયું છે.'
            : 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.'}
        </p>
      </div>

      <div className="pt-2 flex items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-950 text-gold-400 font-bold text-sm hover:bg-navy-900 transition shadow-md"
        >
          <Home className="w-4 h-4" />
          <span>{isGujarati ? 'મુખ્ય પૃષ્ઠ પર પાછા જાઓ' : 'Return Home'}</span>
        </Link>
      </div>
    </div>
  );
}
