interface TickerSegment {
  lead?: string;
  accent: string;
  accentColor: 'red' | 'gold' | 'white';
}

const TICKER_ITEMS: TickerSegment[] = [
  { lead: 'GRAND OPENING ', accent: '13 DEC 2026', accentColor: 'gold' },
  { lead: 'REDEFINE YOUR ', accent: 'STRENGTH', accentColor: 'red' },
  { lead: 'INAUGURAL OFFER ', accent: '₹999 ONLY', accentColor: 'gold' },
  { lead: 'GYM • YOGA • ', accent: 'DANCE', accentColor: 'red' },
  { lead: 'ZUMBA & ', accent: 'BOXING', accentColor: 'red' },
  { lead: '10:30 AM – 3:30 PM ', accent: 'LADIES EXCLUSIVE', accentColor: 'gold' },
  { lead: '5 AM – 10 PM ', accent: 'UNISEX ACCESS', accentColor: 'red' },
  { lead: 'SS COLONY • ', accent: 'MADURAI-16', accentColor: 'gold' },
];

const ACCENT_CLASS: Record<TickerSegment['accentColor'], string> = {
  red: 'text-primary-container',
  gold: 'text-secondary-container',
  white: 'text-white',
};

function TickerTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex items-center shrink-0" aria-hidden={ariaHidden}>
      {TICKER_ITEMS.map((item, idx) => (
        <div key={idx} className="flex items-center shrink-0">
          <span className="font-headline font-bold uppercase tracking-[0.14em] text-xs sm:text-sm md:text-base whitespace-nowrap text-on-surface px-5 md:px-7">
            {item.lead}
            <span className={ACCENT_CLASS[item.accentColor]}>{item.accent}</span>
          </span>
          <span className="text-secondary-container text-xs md:text-sm select-none" aria-hidden="true">
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MarqueeTicker() {
  return (
    <section
      aria-label="Quaraa'z Highlights"
      className="marquee-wrapper relative w-full overflow-hidden bg-[#0e0e0e] border-y border-primary-container/80 py-3.5 md:py-4 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-[#0e0e0e] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-[#0e0e0e] to-transparent z-10" />

      <div className="animate-marquee">
        <TickerTrack />
        <TickerTrack ariaHidden />
      </div>
    </section>
  );
}
