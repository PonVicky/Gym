import { useState } from 'react';
import Reveal from '../components/Reveal';
import { BRAND_INFO, GALLERY_ITEMS, GalleryItem } from '../data/quaraazData';

type FilterCategory = 'ALL' | 'EQUIPMENT' | 'TRAINING' | 'FACILITY' | 'EVENTS';

const FILTER_TABS: FilterCategory[] = ['ALL', 'EQUIPMENT', 'TRAINING', 'FACILITY', 'EVENTS'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('ALL');
  const [showAll, setShowAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'ALL'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const visibleItems =
    activeCategory === 'ALL' && !showAll ? filteredItems.slice(0, 7) : filteredItems;

  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      {/* Hero Header */}
      <header className="mb-16 md:mb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal immediate direction="left" className="max-w-4xl">
            <span className="text-primary font-headline font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
              {BRAND_INFO.fullName} • VISUAL ARCHIVE
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black font-headline uppercase tracking-tighter leading-[0.9] text-on-surface">
              THE QUARAA&apos;Z <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
                EXPERIENCE
              </span>
            </h1>
          </Reveal>

          <Reveal immediate direction="right" delay={100} className="flex flex-wrap gap-3">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={
                    isActive
                      ? 'px-6 py-2.5 bg-secondary-container text-on-secondary-container font-headline font-bold uppercase text-sm tracking-widest transition-all'
                      : 'px-6 py-2.5 bg-surface-container-low text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all font-headline font-bold uppercase text-sm tracking-widest'
                  }
                >
                  {tab}
                </button>
              );
            })}
          </Reveal>
        </div>
      </header>

      {/* Masonry Gallery */}
      <div className="masonry-grid">
        {visibleItems.map((item, idx) => (
          <Reveal
            key={`${activeCategory}-${item.id}`}
            direction="up"
            delay={(idx % 3) * 80}
            className="masonry-item"
          >
            <div
              onClick={() => setSelectedItem(item)}
              className="group relative overflow-hidden bg-surface-container-low cursor-pointer"
            >
              <img
                alt={item.alt}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 opacity-85 group-hover:opacity-100"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div>
                  <p className="text-primary font-headline font-bold uppercase tracking-widest text-xs mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-white font-headline font-black text-2xl uppercase tracking-tighter">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Discover More Toggle */}
      {activeCategory === 'ALL' && !showAll && (
        <Reveal direction="up" className="mt-20 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="group flex flex-col items-center gap-4 hover:opacity-80 transition-opacity"
          >
            <span className="text-on-surface-variant font-label uppercase tracking-widest text-xs">
              DISCOVER MORE ({GALLERY_ITEMS.length - 7} MORE)
            </span>
            <div className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center group-hover:border-primary-container transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-primary-container">
                expand_more
              </span>
            </div>
          </button>
        </Reveal>
      )}

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-surface-container-low overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-background/80 text-white hover:bg-primary-container transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-secondary-container font-label text-xs uppercase tracking-widest font-bold block mb-1">
                  {selectedItem.category}
                </span>
                <h3 className="font-headline text-2xl md:text-3xl font-black uppercase text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <p className="text-on-surface-variant text-sm max-w-md">{selectedItem.alt}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
