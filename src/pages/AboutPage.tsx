import Reveal from '../components/Reveal';
import { BRAND_INFO, GYM_IMAGES, TRAINERS, buildWhatsAppUrl } from '../data/quaraazData';

interface AboutPageProps {
  onOpenJoinModal: (initialSubject?: string) => void;
}

export default function AboutPage({ onOpenJoinModal }: AboutPageProps) {
  return (
    <main className="pt-20">
      {/* Hero Section: Kinetic Monolith */}
      <section className="relative h-[75vh] min-h-[560px] max-h-[819px] flex items-end overflow-hidden px-6 md:px-12 pb-16 md:pb-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-10" />
          <img
            className="w-full h-full object-cover grayscale opacity-60"
            alt="Dramatic wide shot of Quaraa'z Fitness & Yoga interior"
            src={GYM_IMAGES.gymNeonHero}
          />
        </div>
        <div className="relative z-20 w-full max-w-7xl">
          <Reveal immediate direction="up" delay={0}>
            <span className="font-label text-xs uppercase tracking-[0.2em] text-secondary-container mb-4 block font-bold">
              GRAND OPENING • {BRAND_INFO.openingDateLong}
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-[8.5rem] font-headline font-black uppercase leading-[0.85] tracking-tighter text-on-surface">
              THE
              <br />
              <span className="text-primary-container">QUARAA&apos;Z</span>
              <br />
              STORY
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <Reveal direction="left">
            <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tighter mb-10 md:mb-12">
              REDEFINE YOUR STRENGTH
            </h2>
            <div className="space-y-8 text-lg text-on-surface-variant leading-relaxed font-light">
              <p>
                Opening its doors on <strong className="text-white">13 December 2026</strong> at SS
                Colony, Madurai, <strong className="text-white">Quaraa&apos;z Fitness &amp; Yoga</strong>{' '}
                is engineered for every body and every ambition—combining raw iron, functional yoga,
                high-energy dance, Zumba, and combat boxing under one roof.
              </p>
              <p>
                Located at{' '}
                <strong className="text-white">
                  No.52, Janaki Narayanan St, SS Colony (DTDC Courier Upstairs), Madurai-16
                </strong>
                , we run full unisex hours from <strong className="text-white">5:00 AM to 10:00 PM</strong>{' '}
                alongside a dedicated{' '}
                <strong className="text-secondary-container">
                  10:30 AM to 3:30 PM Exclusively for Ladies
                </strong>{' '}
                training window.
              </p>
              <p className="text-on-surface font-medium italic">
                &quot;Redefine your strength — one disciplined session at a time.&quot;
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="bg-surface-container-low h-full flex items-center justify-center p-8 aspect-square">
                <span className="material-symbols-outlined material-symbols-filled text-6xl text-primary-container">
                  fitness_center
                </span>
              </div>
              <div className="bg-surface-container-highest h-full flex flex-col justify-end p-8 aspect-square">
                <span className="font-label text-xs text-secondary-container uppercase tracking-widest mb-2">
                  OPENING OFFER
                </span>
                <span className="font-headline text-3xl md:text-4xl font-black text-white leading-tight">
                  {BRAND_INFO.openingOffer}
                </span>
              </div>
              <div className="col-span-2 relative overflow-hidden h-64">
                <img
                  className="w-full h-full object-cover"
                  alt="Close up of heavy textured metal gym equipment and dumbbells under red lighting"
                  src={GYM_IMAGES.redDumbbell}
                />
                <div className="absolute inset-0 bg-primary-container/20 mix-blend-multiply" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-container-lowest py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1920px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <Reveal direction="up" delay={0} className="space-y-2">
            <div className="text-5xl md:text-7xl font-headline font-black text-secondary-container tracking-tighter">
              ₹999
            </div>
            <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Grand Opening Offer
            </div>
          </Reveal>
          <Reveal direction="up" delay={100} className="space-y-2">
            <div className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter">
              05
            </div>
            <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Gym • Yoga • Dance • Zumba • Boxing
            </div>
          </Reveal>
          <Reveal direction="up" delay={200} className="space-y-2">
            <div className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter">
              17<span className="text-primary-container">HRS</span>
            </div>
            <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              5 AM – 10 PM Unisex Access
            </div>
          </Reveal>
          <Reveal direction="up" delay={300} className="space-y-2">
            <div className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter">
              05<span className="text-secondary-container">HRS</span>
            </div>
            <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              10:30 AM – 3:30 PM Ladies Only
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative py-32 md:py-44 px-6 md:px-12 overflow-hidden flex justify-center text-center">
        <div className="absolute inset-0 bg-primary-container z-0 opacity-10" />
        <Reveal direction="up" className="max-w-5xl relative z-10">
          <span className="material-symbols-outlined material-symbols-filled text-6xl text-primary mb-8 inline-block">
            format_quote
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-7xl font-headline font-black uppercase italic tracking-tighter leading-tight">
            &quot;WE DO NOT JUST BUILD BODIES; WE{' '}
            <span className="text-primary-container">REDEFINE STRENGTH</span>. EVERY SESSION IS A
            STEP TOWARD YOUR BEST SELF.&quot;
          </h2>
        </Reveal>
      </section>

      {/* Trainer Profiles: THE ARCHITECTS */}
      <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 md:mb-24 gap-8">
          <Reveal direction="left">
            <span className="font-label text-xs uppercase tracking-widest text-primary-container mb-4 block font-bold">
              COACHING TEAM
            </span>
            <h2 className="text-5xl md:text-8xl font-headline font-black uppercase tracking-tighter">
              THE ARCHITECTS
            </h2>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <p className="max-w-md text-on-surface-variant md:text-right">
              Specialists across strength, yoga, dance, Zumba, and boxing — guiding both unisex and
              ladies-exclusive sessions.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRAINERS.map((trainer, idx) => (
            <Reveal key={trainer.name} direction="up" delay={idx * 90}>
              <div className="group relative aspect-[3/4] bg-surface-container-low overflow-hidden">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  alt={trainer.alt}
                  src={trainer.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="font-label text-xs uppercase text-secondary-container mb-2 tracking-widest font-bold">
                    {trainer.role}
                  </div>
                  <h3 className="text-3xl font-headline font-black uppercase text-white leading-none mb-2">
                    {trainer.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {trainer.specialty}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location & Google Maps CTA Section */}
      <section className="py-24 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-[1920px] mx-auto border-t border-outline-variant/40 pt-16 md:pt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal direction="left">
            <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tighter mb-6">
              VISIT US AT SS COLONY, MADURAI
            </h2>
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-8">
              {BRAND_INFO.fullAddress}. Come tour the floor ahead of our{' '}
              <span className="text-secondary-container font-bold">13/12/2026</span> Grand Opening!
            </p>
            <div className="aspect-video w-full bg-surface-container-lowest overflow-hidden relative border-2 border-surface-container-high">
              <iframe
                title="Quaraa'z Fitness & Yoga Google Map"
                src={BRAND_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0 grayscale contrast-125 opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="flex flex-col justify-center">
            <div className="space-y-10">
              <div>
                <div className="font-label text-xs text-primary uppercase tracking-widest mb-3">
                  Call Our Front Desk
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {BRAND_INFO.phones.map((p) => (
                    <a
                      key={p.raw}
                      href={`tel:+${p.raw}`}
                      className="text-xl md:text-2xl font-headline font-bold uppercase hover:text-primary-container transition-colors"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-label text-xs text-secondary-container uppercase tracking-widest mb-2">
                  Grand Opening Offer
                </div>
                <div className="text-2xl md:text-3xl font-headline font-black uppercase text-secondary-container">
                  {BRAND_INFO.openingOffer} • 13 DECEMBER 2026
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => onOpenJoinModal('GRAND OPENING ₹999 OFFER')}
                  className="flex-1 bg-primary-container text-on-primary-container py-5 px-8 text-lg md:text-xl font-headline font-black uppercase tracking-widest hover:bg-inverse-primary transition-colors"
                >
                  CLAIM ₹999 OFFER
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${BRAND_INFO.fullName}! I'd like to visit your SS Colony Madurai branch and claim the ₹999 Grand Opening offer.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] text-white py-5 px-8 text-lg font-headline font-black uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">chat</span>
                  WHATSAPP
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
