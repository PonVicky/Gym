import MarqueeTicker from '../components/MarqueeTicker';
import Reveal from '../components/Reveal';
import {
  BRAND_INFO,
  GYM_IMAGES,
  INFRASTRUCTURE_ITEMS,
  PROGRAMS_LIST,
  buildWhatsAppUrl,
} from '../data/quaraazData';

interface HomePageProps {
  onOpenJoinModal: (initialSubject?: string) => void;
}

export default function HomePage({ onOpenJoinModal }: HomePageProps) {
  const scrollToPrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <header className="relative min-h-screen w-full flex items-center overflow-hidden bg-surface-container-lowest pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <img
            alt="Quaraa'z Fitness & Yoga main training floor"
            className="w-full h-full object-cover opacity-55 grayscale hover:grayscale-0 transition-all duration-700 scale-105"
            src={GYM_IMAGES.mainFloor}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 px-6 md:px-12 lg:px-24 max-w-[1320px] py-8">
          <Reveal immediate direction="up" delay={0}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-xs font-black tracking-[0.2em] uppercase">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                GRAND OPENING • {BRAND_INFO.openingDate}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-primary-container text-on-primary-container px-4 py-1.5 font-headline text-xs font-black tracking-[0.15em] uppercase">
                <span className="material-symbols-outlined text-sm">workspace_premium</span>
                OFFER: {BRAND_INFO.openingOffer}
              </span>
            </div>
          </Reveal>

          <Reveal immediate direction="up" delay={80}>
            <p className="font-headline text-secondary-container text-base md:text-xl font-bold uppercase tracking-[0.25em] mb-3">
              {BRAND_INFO.fullName} • {BRAND_INFO.category}
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-headline font-black leading-[0.92] tracking-tighter uppercase mb-6 text-on-surface">
              REDEFINE YOUR <span className="text-primary-container">STRENGTH</span>. TRANSFORM YOUR{' '}
              <span className="underline decoration-4 decoration-secondary-container underline-offset-8">
                LIFESTYLE
              </span>
              .
            </h1>
          </Reveal>

          <Reveal immediate direction="up" delay={160}>
            {/* Flyer Key Highlights Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl bg-surface-container-low/90 backdrop-blur-md p-5 border-l-4 border-secondary-container mb-8">
              <div>
                <span className="font-label text-[10px] uppercase tracking-widest text-primary-container font-bold block">
                  WORKING HOURS (UNISEX)
                </span>
                <span className="font-headline font-bold text-white text-sm md:text-base">
                  {BRAND_INFO.hours.unisex}
                </span>
              </div>
              <div>
                <span className="font-label text-[10px] uppercase tracking-widest text-secondary-container font-bold block">
                  EXCLUSIVELY FOR LADIES
                </span>
                <span className="font-headline font-bold text-white text-sm md:text-base">
                  {BRAND_INFO.hours.ladies}
                </span>
              </div>
              <div>
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold block">
                  LOCATION
                </span>
                <span className="font-headline font-bold text-white text-sm md:text-base">
                  SS Colony, Madurai-16
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal immediate direction="up" delay={240}>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6">
              <button
                type="button"
                onClick={() => onOpenJoinModal('GRAND OPENING ₹999 OFFER')}
                className="action-gradient text-on-primary-container font-headline font-extrabold px-10 py-5 text-lg tracking-tight hover:scale-105 active:scale-95 transition-all uppercase shadow-lg shadow-primary-container/20"
              >
                Claim ₹999 Offer
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi ${BRAND_INFO.fullName}! I want to claim the Grand Opening (13/12/2026) ₹999 offer.`
                )}
                target="_blank"
                rel="noreferrer"
                className="border border-[#25D366]/60 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white font-headline font-bold px-8 py-5 text-lg tracking-tight transition-all uppercase inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">chat</span>
                WhatsApp Us
              </a>
              <button
                type="button"
                onClick={scrollToPrograms}
                className="text-on-surface font-headline font-bold py-5 px-2 text-lg tracking-tight uppercase flex items-center group"
              >
                Explore Programs
                <span className="material-symbols-outlined ml-2 group-hover:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Kinetic Ticker Strip */}
      <MarqueeTicker />

      {/* Why Choose Us / Standard Section */}
      <section className="py-24 bg-surface-container-low px-6 md:px-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-8">
            <Reveal direction="left">
              <p className="text-primary-container font-label font-bold tracking-[0.3em] uppercase mb-4">
                Opening 13 December 2026
              </p>
              <h2 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter">
                THE QUARAA&apos;Z STANDARD
              </h2>
            </Reveal>
            <Reveal direction="right" delay={100}>
              <p className="max-w-md text-on-surface-variant font-body leading-relaxed md:text-right">
                {BRAND_INFO.tagline}. Built for Madurai&apos;s athletes and beginners alike — featuring
                all-day unisex access and a dedicated ladies-only training window.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-0 border border-outline-variant/10">
            {INFRASTRUCTURE_ITEMS.map((item, idx) => (
              <Reveal
                key={item.title}
                direction="up"
                delay={idx * 90}
                className={`bg-surface-container p-8 lg:p-10 hover:bg-surface-bright transition-colors group ${
                  idx < INFRASTRUCTURE_ITEMS.length - 1
                    ? 'border-b md:border-b-0 md:border-r border-outline-variant/10'
                    : ''
                }`}
              >
                <span className="material-symbols-outlined text-4xl text-primary-container mb-8 block">
                  {item.icon}
                </span>
                <h3 className="font-headline font-bold text-xl uppercase mb-4 group-hover:text-secondary-container transition-colors">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed uppercase tracking-tight">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview Section: GYM | YOGA | DANCE | ZUMBA | BOXING */}
      <section id="programs" className="py-24 bg-surface px-6 md:px-12">
        <div className="max-w-[1920px] mx-auto">
          <Reveal direction="up" className="text-center mb-16">
            <span className="font-label text-xs uppercase tracking-[0.3em] text-secondary-container font-bold block mb-3">
              FIVE CORE DISCIPLINES
            </span>
            <h2 className="text-4xl md:text-7xl font-headline font-black uppercase tracking-tighter">
              QUARAA&apos;Z <span className="text-primary-container">PROGRAMS</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROGRAMS_LIST.map((program, idx) => (
              <Reveal key={program.id} direction="up" delay={idx * 90}>
                <div
                  onClick={() => onOpenJoinModal(program.title.toUpperCase())}
                  className="relative group h-[480px] md:h-[560px] overflow-hidden bg-surface-container-highest cursor-pointer"
                >
                  <img
                    alt={program.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                    src={program.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute bottom-0 p-7 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="text-secondary-container font-label text-xs tracking-widest uppercase mb-2 block">
                      {program.tag}
                    </span>
                    <h3 className="text-3xl font-headline font-black uppercase text-white mb-3">
                      {program.title}
                    </h3>
                    <p className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm uppercase">
                      {program.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
