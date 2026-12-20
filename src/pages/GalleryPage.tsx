import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SanctuaryImage } from '../components/SanctuaryImage';
import { ArchivalBotanicalPlate } from '../components/BotanicalMark';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { SANCTUARY_EASE } from '../animations/motion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function GalleryPage() {
  useDocumentTitle(
    'Gallery – Soul Sanctuary Pakistan',
    'Browse sanctuary photography and archive plates across community gatherings, yoga, meditation, retreats, events, nature, and Eco Haveli.'
  );

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const aspectClass = (aspect: string) => {
    switch (aspect) {
      case 'portrait':
        return 'aspect-[3/4]';
      case 'wide':
        return 'aspect-[16/10]';
      case 'tall':
        return 'aspect-[2/3]';
      default:
        return 'aspect-square';
    }
  };

  const activeItem = selectedIndex !== null ? filtered[selectedIndex] : null;

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="bg-[#F8F6F0] py-20 sm:py-24 border-b border-[#183D32]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#85845E]">
              Visual Archive &amp; Gallery
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.08] font-normal text-[#183D32]">
              Moments of Light, Silence &amp; Belonging.
            </h1>
            <p className="text-[17px] leading-relaxed text-[#292C28]/82 max-w-2xl">
              Explore imagery across Eco Haveli, outdoor practices, retreats, and community
              life. Slots awaiting original authorized photographs are displayed as archival
              botanical plates.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors border ${
                    selected
                      ? 'bg-[#183D32] text-[#F8F6F0] border-[#183D32]'
                      : 'bg-transparent text-[#183D32] border-[#183D32]/20 hover:bg-[#E9E0D2]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry Layout */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.03, ease: SANCTUARY_EASE }}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group block w-full text-left break-inside-avoid overflow-hidden focus-visible:outline-[#183D32]"
              >
                <div className={`w-full overflow-hidden bg-[#E9E0D2] ${aspectClass(item.aspect)}`}>
                  {item.image ? (
                    <SanctuaryImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      fallbackTitle={item.title}
                    />
                  ) : (
                    <ArchivalBotanicalPlate motif={item.archivalMotif} title={item.title} />
                  )}
                </div>
                <div className="pt-3 pb-1 flex items-baseline justify-between gap-4">
                  <span className="font-serif text-[21px] text-[#183D32] group-hover:opacity-75 transition-opacity">
                    {item.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#85845E] shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-[#292C28]/65">{item.location}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#102921]/95 text-[#F8F6F0] flex flex-col justify-between p-5 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
          >
            <div
              className="flex items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs uppercase tracking-[0.16em] text-[#A7B89F] tabular-nums">
                {selectedIndex + 1} / {filtered.length} · {activeItem.category}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#F8F6F0]/25 hover:bg-[#F8F6F0]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="flex-1 flex items-center justify-center gap-4 my-6 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#F8F6F0]/25 hover:bg-[#F8F6F0]/10 transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: SANCTUARY_EASE }}
                className="max-w-4xl max-h-[68vh] w-full flex items-center justify-center overflow-hidden"
              >
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    referrerPolicy="no-referrer"
                    className="max-h-[68vh] w-auto object-contain"
                  />
                ) : (
                  <div className="w-full max-w-md aspect-square">
                    <ArchivalBotanicalPlate
                      motif={activeItem.archivalMotif}
                      title={activeItem.title}
                    />
                  </div>
                )}
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#F8F6F0]/25 hover:bg-[#F8F6F0]/10 transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="max-w-3xl mx-auto text-center space-y-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-serif text-2xl sm:text-3xl">{activeItem.title}</h2>
              <p className="text-sm text-[#E9E0D2]/85">{activeItem.caption}</p>
              <p className="text-xs text-[#A7B89F]">{activeItem.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
