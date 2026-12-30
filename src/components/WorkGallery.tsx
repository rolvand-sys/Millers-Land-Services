import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Trees, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import type { CmsWorkPhoto } from '../types/cms';
import { resolveAssetUrl } from '../utils/assetUrl';

function ProjectFieldDiagram({ specKey }: { specKey: string }) {
  const kind = specKey.replace('svg:', '');

  const specTagMap: Record<string, { code: string; metric: string }> = {
    'culvert-drainage': { code: 'HYD-06', metric: '18" RCP · 1.5% SLOPE' },
    'forestry-mulching': { code: 'CAN-07', metric: 'OAK HAMMOCK SAFE' },
    'stump-extraction': { code: 'EXC-08', metric: '24" TAPROOT PULL' },
    'fence-line-clearing': { code: 'BND-09', metric: '16 FT CLEAR LANE' },
    'limerock-pad': { code: 'AGG-10', metric: '6" COMPACTED BASE' },
    'storm-debris-haul': { code: 'HAUL-11', metric: '5× DUMP LOADS' },
    'pasture-reclamation': { code: 'TRC-12', metric: '5.0 AC OPENED' },
  };
  const tag = specTagMap[kind] ?? { code: 'FIELD', metric: 'SITE SPEC' };

  return (
    <svg
      viewBox="0 0 700 400"
      className="w-full h-full object-cover select-none"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D141A" />
          <stop offset="55%" stopColor="#242424" />
          <stop offset="100%" stopColor="#313131" />
        </linearGradient>
        <pattern id={`grid-${kind}`} width="35" height="35" patternUnits="userSpaceOnUse">
          <path
            d="M 35 0 L 0 0 0 35"
            fill="none"
            stroke="#409444"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
        </pattern>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#409444" />
        </marker>
      </defs>

      <rect width="700" height="400" fill={`url(#bg-${kind})`} />
      <rect width="700" height="400" fill={`url(#grid-${kind})`} />

      {/* Subtle Topographic Contours */}
      <path
        d="M -20 310 Q 170 255 340 295 T 720 260"
        fill="none"
        stroke="#409444"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M -20 340 Q 200 285 370 325 T 720 295"
        fill="none"
        stroke="#A1A1AA"
        strokeOpacity="0.25"
        strokeWidth="2.5"
      />

      {/* Domain Diagram Artwork */}
      {kind === 'culvert-drainage' && (
        <g>
          <path
            d="M 40 220 L 210 220 L 270 290 L 430 290 L 490 220 L 660 220"
            fill="none"
            stroke="#409444"
            strokeWidth="4"
          />
          <rect x="285" y="195" width="130" height="40" rx="6" fill="#313131" stroke="#A1A1AA" strokeWidth="1.5" />
          <ellipse cx="350" cy="260" rx="44" ry="44" fill="#0D141A" stroke="#E4E4E7" strokeWidth="5" />
          <ellipse cx="350" cy="260" rx="31" ry="31" fill="none" stroke="#409444" strokeDasharray="6 4" strokeWidth="2" />
          <path d="M 110 202 L 180 202" stroke="#409444" strokeWidth="4" markerEnd="url(#arrow)" />
          <text x="85" y="185" fill="#E4E4E7" fontSize="14" fontFamily="monospace">
            CANAL BANK, DITCH &amp; DRAINAGE FLOW
          </text>
        </g>
      )}

      {kind === 'forestry-mulching' && (
        <g>
          <line x1="70" y1="285" x2="630" y2="285" stroke="#409444" strokeWidth="5" />
          {[190, 355, 515].map((cx) => (
            <g key={cx}>
              <rect x={cx - 8} y="160" width="16" height="125" fill="#313131" stroke="#A1A1AA" strokeWidth="1.5" />
              <circle cx={cx} cy="135" r="56" fill="#313131" fillOpacity="0.8" stroke="#E4E4E7" strokeWidth="2" />
              <circle cx={cx - 24} cy="150" r="34" fill="#409444" fillOpacity="0.3" />
            </g>
          ))}
          <text x="80" y="105" fill="#6BBF59" fontSize="14" fontFamily="monospace">
            LOT CLEARING · BRUSH &amp; FUEL REDUCTION
          </text>
        </g>
      )}

      {kind === 'stump-extraction' && (
        <g>
          <path d="M 60 225 L 250 225 L 285 305 L 415 305 L 450 225 L 640 225" fill="none" stroke="#409444" strokeWidth="4" />
          <path d="M 250 225 L 450 225" stroke="#A1A1AA" strokeDasharray="8 6" strokeWidth="3" />
          <path d="M 320 205 L 380 205 L 368 155 L 332 155 Z" fill="#313131" stroke="#409444" strokeWidth="2" />
          <path d="M 315 205 Q 290 235 275 245 M 350 205 L 350 255 M 385 205 Q 410 235 425 245" stroke="#E4E4E7" strokeWidth="3" fill="none" />
          <text x="90" y="125" fill="#E4E4E7" fontSize="14" fontFamily="monospace">
            WOOD GRINDING &amp; STUMP EXTRACTION
          </text>
        </g>
      )}

      {kind === 'fence-line-clearing' && (
        <g>
          <rect x="85" y="150" width="530" height="105" fill="#313131" fillOpacity="0.6" stroke="#A1A1AA" strokeWidth="3" />
          <line x1="85" y1="202" x2="615" y2="202" stroke="#409444" strokeDasharray="10 6" strokeWidth="2.5" />
          {[115, 235, 355, 475, 585].map((x) => (
            <g key={x}>
              <circle cx={x} cy="150" r="7" fill="#409444" />
              <circle cx={x} cy="255" r="7" fill="#E4E4E7" />
            </g>
          ))}
          <text x="95" y="125" fill="#E4E4E7" fontSize="14" fontFamily="monospace">
            RIGHT-OF-WAY &amp; FENCE LINE CORRIDOR
          </text>
        </g>
      )}

      {kind === 'limerock-pad' && (
        <g>
          <rect x="115" y="180" width="470" height="32" rx="4" fill="#409444" fillOpacity="0.9" />
          <rect x="115" y="216" width="470" height="38" rx="4" fill="#313131" stroke="#A1A1AA" strokeWidth="1" />
          <rect x="115" y="258" width="470" height="34" rx="4" fill="#0D141A" stroke="#52525B" strokeWidth="1" />
          <text x="135" y="201" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">
            HOUSE PAD / DRIVEWAY / HORSE ARENA
          </text>
          <text x="135" y="240" fill="#E4E4E7" fontSize="13" fontFamily="monospace">
            COMPACTED CLEAN FILL SUB-BASE
          </text>
          <text x="135" y="280" fill="#A1A1AA" fontSize="12" fontFamily="monospace">
            RE-SLOPED &amp; GRADED NATIVE GROUND
          </text>
        </g>
      )}

      {kind === 'storm-debris-haul' && (
        <g>
          <rect x="165" y="180" width="320" height="82" rx="6" fill="#242424" stroke="#E4E4E7" strokeWidth="3.5" />
          <polygon points="180,180 265,132 375,142 465,180" fill="#313131" stroke="#A1A1AA" strokeWidth="1.5" />
          <circle cx="245" cy="274" r="22" fill="#0D141A" stroke="#409444" strokeWidth="5" />
          <circle cx="405" cy="274" r="22" fill="#0D141A" stroke="#409444" strokeWidth="5" />
          <line x1="485" y1="225" x2="545" y2="255" stroke="#409444" strokeWidth="5" />
          <text x="165" y="112" fill="#E4E4E7" fontSize="14" fontFamily="monospace">
            DUMP TRUCK &amp; LOWBOY DEBRIS HAUL
          </text>
        </g>
      )}

      {kind === 'pasture-reclamation' && (
        <g>
          <rect x="95" y="135" width="510" height="150" rx="8" fill="#313131" fillOpacity="0.45" stroke="#A1A1AA" strokeWidth="2.5" />
          <path d="M 95 210 Q 350 165 605 210" fill="none" stroke="#409444" strokeWidth="3.5" />
          <path d="M 95 245 Q 350 205 605 245" fill="none" stroke="#E4E4E7" strokeWidth="2.5" />
          <text x="115" y="118" fill="#6BBF59" fontSize="14" fontFamily="monospace">
            ACREAGE CLEARING &amp; HABITAT RESTORATION
          </text>
        </g>
      )}

      {/* Corner Field Spec Tag */}
      <g transform="translate(24, 24)">
        <rect width="235" height="32" rx="6" fill="#0D141A" fillOpacity="0.92" stroke="#409444" strokeWidth="1.5" />
        <text x="14" y="21" fill="#6BBF59" fontSize="12" fontWeight="bold" fontFamily="monospace">
          {tag.code} · {tag.metric}
        </text>
      </g>
    </svg>
  );
}

export function WorkGallery() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.gallery;
  const photos = cms.workPhotos;

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFailedIds({});
  }, [photos]);

  const activePhoto: CmsWorkPhoto | null =
    selectedIndex !== null ? photos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null || photos.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length]);

  const markFailed = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const renderMedia = (photo: CmsWorkPhoto, isModal: boolean, index: number) => {
    const title = language === 'en' ? photo.titleEn : photo.titleEs;
    const location = language === 'en' ? photo.locationEn : photo.locationEs;

    if (photo.url?.startsWith('svg:')) {
      return <ProjectFieldDiagram specKey={photo.url} />;
    }

    const isFailed = Boolean(failedIds[photo.id]) || !photo.url;
    if (!isFailed) {
      return (
        <img
          src={resolveAssetUrl(photo.url)}
          alt={`${title} — ${location}`}
          referrerPolicy="no-referrer"
          loading={isModal ? 'eager' : 'lazy'}
          onError={() => markFailed(photo.id)}
          className={
            isModal
              ? 'w-full h-full object-contain'
              : 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
          }
        />
      );
    }

    return (
      <div className="w-full h-full bg-gradient-to-br from-[var(--cv-dark-card)] to-[var(--cv-dark-surface)] flex flex-col items-center justify-center p-6 text-center text-neutral-300">
        <Trees className="w-9 h-9 text-[var(--cv-accent)] mb-2" aria-hidden="true" />
        <span className="text-xs font-mono text-neutral-400">
          {t.gallery.fallbackLabel} · {String(index + 1).padStart(2, '0')}
        </span>
        <span className="text-sm font-semibold text-white mt-1">{title}</span>
      </div>
    );
  };

  return (
    <section id="our-work" className="bg-[#F3F7F3] py-16 sm:py-22 border-b border-[#DCE6DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#264D28]">
            {sec.kicker[language]}
          </p>
          <h2
            className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight text-[#0D141A] leading-[1.04]"
            style={{ textWrap: 'balance' }}
          >
            {sec.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#0D141A]/80 leading-relaxed">
            {sec.subtitle[language]}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            photos.length <= 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {photos.map((photo, index) => {
            const title = language === 'en' ? photo.titleEn : photo.titleEs;
            const location = language === 'en' ? photo.locationEn : photo.locationEs;
            const caption = language === 'en' ? photo.captionEn : photo.captionEs;

            return (
              <figure
                key={photo.id}
                className="group bg-white border border-[#DCE6DD] rounded-xl overflow-hidden flex flex-col shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`${t.gallery.zoomLabel}: ${title}`}
                  className="relative aspect-[7/4] w-full overflow-hidden bg-[var(--cv-dark-surface)] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-primary)]"
                >
                  {renderMedia(photo, false, index)}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  />

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-[#6BBF59]">{location}</p>
                      <p className="font-display font-bold uppercase text-lg text-white leading-tight">
                        {title}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-black/55 border border-white/20 text-white shrink-0">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <figcaption className="p-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'en' ? activePhoto.titleEn : activePhoto.titleEs}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[var(--cv-dark-surface)] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#6BBF59]">
                  {language === 'en' ? activePhoto.locationEn : activePhoto.locationEs}
                </p>
                <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-white truncate">
                  {language === 'en' ? activePhoto.titleEn : activePhoto.titleEs}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10] max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              {renderMedia(activePhoto, true, selectedIndex)}

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                }
                aria-label={t.gallery.prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#409444] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                aria-label={t.gallery.nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#409444] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-neutral-300">
              <p>{language === 'en' ? activePhoto.captionEn : activePhoto.captionEs}</p>
              <span className="font-mono text-neutral-400 tabular-nums shrink-0">
                {selectedIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
