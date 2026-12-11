import { useState } from 'react';
import Reveal from '../components/Reveal';
import {
  BRAND_INFO,
  GYM_IMAGES,
  LEGACY_RECORDS,
  LegacyRecord,
  UPCOMING_OPERATIONS,
} from '../data/quaraazData';

interface EventsPageProps {
  onOpenJoinModal: (initialSubject?: string) => void;
}

export default function EventsPage({ onOpenJoinModal }: EventsPageProps) {
  const [selectedReplay, setSelectedReplay] = useState<LegacyRecord | null>(null);
  const [showAllDetails, setShowAllDetails] = useState(false);

  return (
    <main className="pt-28 md:pt-32 pb-24 px-6 md:px-12 max-w-[1920px] mx-auto">
      {/* Hero Section: Grand Opening Featured Event */}
      <section className="mb-24">
        <Reveal immediate direction="up">
          <div className="relative w-full min-h-[460px] md:aspect-[21/9] overflow-hidden group bg-surface-container-lowest">
            <img
              className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700 absolute inset-0"
              alt="Quaraa'z Fitness & Yoga Grand Opening"
              src={GYM_IMAGES.ironTitanHero}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 items-start">
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="bg-secondary-container text-on-secondary-container px-4 py-1 font-label font-bold text-xs uppercase tracking-widest">
                  GRAND OPENING • {BRAND_INFO.openingDate}
                </div>
                <div className="bg-primary-container text-on-primary-container px-4 py-1 font-label font-bold text-xs uppercase tracking-widest">
                  {BRAND_INFO.openingOffer}
                </div>
              </div>
              <h1 className="font-headline font-black text-4xl sm:text-6xl md:text-8xl lg:text-[8rem] text-on-surface leading-none uppercase tracking-tighter mb-6 kinetic-text">
                QUARAA&apos;Z
                <br />
                GRAND OPENING
              </h1>
              <div className="flex flex-wrap items-center gap-6 md:gap-8">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined material-symbols-filled text-primary-container">
                    location_on
                  </span>
                  <span className="font-label uppercase tracking-widest text-sm font-bold">
                    SS COLONY, MADURAI-16
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined material-symbols-filled text-primary-container">
                    calendar_today
                  </span>
                  <span className="font-label uppercase tracking-widest text-sm font-bold">
                    13 DEC 2026 • 5 AM ONWARDS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenJoinModal('GRAND OPENING ₹999 OFFER')}
                  className="bg-primary-container text-on-primary-container px-8 md:px-10 py-4 font-headline font-black text-lg md:text-xl uppercase tracking-tighter hover:bg-inverse-primary transition-all flex items-center gap-4"
                >
                  CLAIM ₹999 OFFER
                  <span className="material-symbols-outlined">trending_flat</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Upcoming Operations Grid */}
      <section className="mb-24">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-6">
          <Reveal direction="left">
            <span className="text-primary-container font-label uppercase tracking-[0.3em] font-bold block mb-2">
              INAUGURAL SCHEDULE
            </span>
            <h2 className="font-headline font-black text-4xl md:text-7xl uppercase tracking-tighter">
              LAUNCH EVENTS
            </h2>
          </Reveal>
          <div className="hidden md:block h-[2px] bg-surface-container-highest flex-grow mx-12 mb-4" />
          <Reveal direction="right" delay={100}>
            <button
              type="button"
              onClick={() => setShowAllDetails((prev) => !prev)}
              className="text-on-surface-variant font-headline font-bold uppercase tracking-widest flex items-center gap-2 hover:text-primary transition-colors"
            >
              {showAllDetails ? 'HIDE SCHEDULE DETAILS' : 'VIEW TIMINGS & DETAILS'}{' '}
              <span className="material-symbols-outlined">north_east</span>
            </button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-surface-container-low">
          {UPCOMING_OPERATIONS.map((op, idx) => (
            <Reveal
              key={op.id}
              direction="up"
              delay={idx * 100}
              className={`p-8 md:p-12 hover:bg-surface-container-high transition-all group cursor-pointer ${
                idx < UPCOMING_OPERATIONS.length - 1
                  ? 'border-b md:border-b-0 md:border-r border-outline-variant/15'
                  : ''
              }`}
            >
              <div
                onClick={() =>
                  onOpenJoinModal(
                    op.id === 'ladies-launch'
                      ? 'LADIES EXCLUSIVE (10:30 AM – 3:30 PM)'
                      : 'GRAND OPENING ₹999 OFFER'
                  )
                }
              >
                <span className="font-headline text-primary-container text-4xl font-black mb-8 block">
                  {op.date}
                </span>
                <h3 className="font-headline font-bold text-3xl uppercase tracking-tighter mb-4 group-hover:text-primary transition-colors">
                  {op.title}
                </h3>
                <p className="text-on-surface-variant mb-6 font-body leading-relaxed">
                  {op.description}
                </p>

                {showAllDetails && (
                  <div className="mb-6 p-4 bg-surface-container-lowest space-y-1 text-xs font-label uppercase tracking-wider text-on-surface-variant">
                    <div className="text-secondary-container font-bold">{op.day}</div>
                    <div>{op.location}</div>
                    <div>{op.capacity}</div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="font-label uppercase tracking-widest text-xs opacity-60">
                    {op.classification}
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-2 group-hover:text-primary-container transition-all">
                    arrow_forward
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Facility Zones Showcase (Asymmetric Bento Grid) */}
      <section>
        <Reveal direction="left" className="mb-12">
          <span className="text-secondary-container font-label uppercase tracking-[0.3em] font-bold block mb-2">
            TRAINING ARENAS
          </span>
          <h2 className="font-headline font-black text-4xl md:text-7xl uppercase tracking-tighter">
            INSIDE QUARAA&apos;Z
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          {LEGACY_RECORDS.map((record, idx) => {
            if (record.featured) {
              return (
                <Reveal
                  key={record.id}
                  direction="up"
                  delay={0}
                  className="md:col-span-2 md:row-span-2 relative overflow-hidden group bg-surface-container-lowest min-h-[420px]"
                >
                  <img
                    className="w-full h-full object-cover opacity-50 grayscale group-hover:scale-110 transition-transform duration-1000"
                    alt={record.alt}
                    src={record.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
                    <span className="text-secondary-container font-label text-xs uppercase tracking-widest mb-2 block">
                      {record.recorded}
                    </span>
                    <h3 className="font-headline text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                      {record.title}
                    </h3>
                    <p className="text-on-surface-variant max-w-sm mb-6">{record.description}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedReplay(record)}
                      className="border border-outline-variant/30 px-6 py-2 font-headline font-bold uppercase tracking-tighter text-sm hover:bg-on-surface hover:text-background transition-colors"
                    >
                      EXPLORE ZONE
                    </button>
                  </div>
                </Reveal>
              );
            }

            if (record.wide) {
              return (
                <Reveal
                  key={record.id}
                  direction="up"
                  delay={120}
                  className="md:col-span-2 md:row-span-1 relative overflow-hidden group bg-surface-container-lowest min-h-[260px] cursor-pointer"
                >
                  <div onClick={() => setSelectedReplay(record)} className="w-full h-full">
                    <img
                      className="w-full h-full object-cover opacity-40 grayscale group-hover:scale-110 transition-transform duration-1000"
                      alt={record.alt}
                      src={record.image}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center px-4">
                        <h3 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter">
                          {record.title}
                        </h3>
                        <span className="font-label text-xs uppercase tracking-[0.4em] text-primary-container">
                          {record.recorded}
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal
                key={record.id}
                direction="up"
                delay={idx * 80}
                className="md:col-span-1 md:row-span-1 relative overflow-hidden group bg-surface-container-lowest min-h-[240px] cursor-pointer"
              >
                <div onClick={() => setSelectedReplay(record)} className="w-full h-full">
                  <img
                    className="w-full h-full object-cover opacity-30 grayscale group-hover:scale-110 transition-transform duration-1000"
                    alt={record.alt}
                    src={record.image}
                  />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background/80 to-transparent">
                    <h3 className="font-headline text-2xl font-bold uppercase tracking-tighter">
                      {record.title}
                    </h3>
                    <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                      {record.recorded}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Zone Detail Modal */}
      {selectedReplay && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedReplay(null)}
        >
          <div
            className="max-w-2xl w-full bg-surface-container-low overflow-hidden border-t-4 border-secondary-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={selectedReplay.image}
                alt={selectedReplay.alt}
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent" />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedReplay(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-background/80 text-white hover:bg-primary-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-8 space-y-4">
              <span className="font-label text-xs text-secondary-container uppercase tracking-widest font-bold block">
                {selectedReplay.recorded} • {BRAND_INFO.name}
              </span>
              <h3 className="font-headline text-3xl font-black uppercase text-white">
                {selectedReplay.title}
              </h3>
              <p className="text-on-surface-variant leading-relaxed">{selectedReplay.description}</p>
              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedReplay(null);
                    onOpenJoinModal('GRAND OPENING ₹999 OFFER');
                  }}
                  className="bg-primary-container text-on-primary-container font-headline font-bold uppercase px-6 py-3 text-sm tracking-widest hover:bg-inverse-primary transition-colors"
                >
                  CLAIM ₹999 OPENING OFFER
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
