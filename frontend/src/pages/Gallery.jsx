import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Image, ChevronLeft, ChevronRight, X, Layers, Play, Upload } from 'lucide-react';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const isVideoItem = (item) =>
  item?.mediaType === 'video' || /\.(mp4|webm|mov|avi|mkv|m4v)(\?|$)/i.test(item?.imageUrl || '');

export default function Gallery() {
  const { t, isGujarati } = useLanguage();
  const { isAdmin } = useAuth();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lightbox modal index
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const fetchPhotos = () => {
    setLoading(true);
    api.get('/gallery')
      .then(res => {
        if (res.success && res.photos) {
          setPhotos(res.photos);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handlePrev = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded bg-sand-tint text-primary text-xs font-bold uppercase tracking-wider border border-outline">
            {t('gallery')}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary mt-2">
            {isGujarati ? 'સમાજ તસવીર ગેલેરી અને આલ્બમ્સ' : 'Photo & Video Gallery'}
          </h1>
          <p className="text-body-md text-on-surface-muted mt-1">
            {isGujarati ? 'સમાજના સ્નેહ મિલન, ઉત્સવો અને કાર્યક્રમોના ફોટો અને વિડિયો' : 'Photos and videos from society events and celebrations.'}
          </p>
        </div>

        {isAdmin && (
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded bg-primary text-on-primary text-sm font-bold hover:bg-maroon transition shrink-0"
          >
            <Upload className="w-4 h-4" />
            <span>{isGujarati ? '+ ફોટો / વિડિયો અપલોડ કરો (Admin)' : '+ Upload Photos / Videos'}</span>
          </Link>
        )}
      </div>

      {/* Single All Albums Pill */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="px-4 min-h-[42px] rounded text-label-md font-bold bg-primary text-on-primary inline-flex items-center gap-2">
          <Layers className="w-3.5 h-3.5" />
          <span>{isGujarati ? 'બધા આલ્બમ્સ (All Albums)' : 'All Albums'}</span>
        </div>
      </div>

      {/* Photos Masonry / Grid */}
      {loading ? (
        <div className="text-center py-20 text-on-surface-muted font-medium">{t('loading')}</div>
      ) : photos.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded border border-outline space-y-3">
          <Image className="w-12 h-12 text-outline mx-auto" />
          <p className="text-sm font-bold text-primary">
            {isGujarati ? 'હજુ સુધી કોઈ ફોટો કે વિડિયો ઉમેરેલ નથી' : 'No photos or videos uploaded yet'}
          </p>
          <p className="text-xs text-on-surface-muted">
            {isGujarati
              ? 'ફક્ત Admin અથવા Super Admin દ્વારા ગેલેરીમાં ફોટો અને વિડિયો અપલોડ કરી શકાય છે.'
              : 'Only Admin or Super Admin can upload photos and videos to the gallery.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((p, idx) => {
            const isVid = isVideoItem(p);
            return (
              <div
                key={p._id}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative rounded overflow-hidden aspect-[4/3] bg-primary cursor-pointer hover-lift border border-outline"
              >
                {isVid ? (
                  <video
                    src={p.imageUrl}
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={p.imageUrl}
                    alt={p.titleGujarati}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                  />
                )}
                {isVid && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full liquid-glass-dark text-sand text-[10px] font-bold flex items-center gap-1">
                      <Play className="w-3 h-3 fill-sand" />
                      <span>VIDEO</span>
                    </div>
                )}
                      <div className="absolute inset-x-2 bottom-2 rounded liquid-glass-dark opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 p-3.5 flex flex-col justify-end text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-gold-400 uppercase tracking-wider truncate">
                            {p.albumName || 'વાર્ષિક મહોત્સવ'}
                          </span>
                          {p.uploadedBy && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-300 font-semibold shrink-0">
                              {p.uploadedBy}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold mt-0.5 line-clamp-1">
                          {isGujarati ? p.titleGujarati : (p.titleEnglish || p.titleGujarati)}
                        </h4>
                        {p.caption && <p className="text-xs text-slate-200 mt-1 line-clamp-2">{p.caption}</p>}
                      </div>
                    </div>
                    );
          })}
                  </div>
                )}

                {/* Lightbox Modal */}
                {activePhotoIndex !== null && photos[activePhotoIndex] && (
                  <div
                    onClick={() => setActivePhotoIndex(null)}
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                  >
                    <button
                      onClick={() => setActivePhotoIndex(null)}
                      className="absolute top-5 right-5 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
                    >
                      <X className="w-6 h-6" />
                    </button>

                    <button
                      onClick={handlePrev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition z-10"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center space-y-3"
                    >
                      {isVideoItem(photos[activePhotoIndex]) ? (
                        <video
                          src={photos[activePhotoIndex].imageUrl}
                          controls
                          autoPlay
                          className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-elevated"
                        />
                      ) : (
                        <img
                          src={photos[activePhotoIndex].imageUrl}
                          alt=""
                          className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-elevated object-contain"
                        />
                      )}
                      <div className="text-center text-white space-y-1 max-w-xl">
                        <h3 className="font-bold text-base sm:text-lg text-gold-400">
                          {isGujarati
                            ? photos[activePhotoIndex].titleGujarati
                            : (photos[activePhotoIndex].titleEnglish || photos[activePhotoIndex].titleGujarati)}
                        </h3>
                        {photos[activePhotoIndex].caption && (
                          <p className="text-xs text-slate-300">{photos[activePhotoIndex].caption}</p>
                        )}
                        <p className="text-[11px] text-gold-300/90">
                          {photos[activePhotoIndex].albumName}
                          {photos[activePhotoIndex].eventDate ? ` • ${photos[activePhotoIndex].eventDate}` : ''}
                          {photos[activePhotoIndex].uploadedBy ? ` • ${photos[activePhotoIndex].uploadedBy}` : ''}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition z-10"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                )}
              </div>
            );
          }
