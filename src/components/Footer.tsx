import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/quaraazData';
import Reveal from './Reveal';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0e0e0e] w-full border-t border-[#3a3939]/30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 px-6 md:px-12 py-20 md:py-24 max-w-[1920px] mx-auto">
        <Reveal direction="up" delay={0} className="col-span-1">
          <Link to="/" className="inline-block mb-6" aria-label={BRAND_INFO.fullName}>
            <img
              src="/logo.png"
              alt={BRAND_INFO.fullName}
              className="h-16 md:h-20 w-auto object-contain drop-shadow-[0_4px_16px_rgba(255,219,60,0.15)]"
            />
          </Link>
          <p className="text-[#e7bdb8] font-body text-sm leading-relaxed mb-6 uppercase tracking-tighter">
            {BRAND_INFO.tagline}. GRAND OPENING ON {BRAND_INFO.openingDateLong} AT SS COLONY,
            MADURAI.
          </p>
          <div className="flex gap-4 items-center">
            <a
              className="text-white hover:text-[#25D366] transition-colors flex items-center gap-2 text-xs font-headline uppercase tracking-widest"
              href={buildWhatsAppUrl(
                `Hi ${BRAND_INFO.fullName}! I'd like details about the Grand Opening ₹999 offer.`
              )}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <span className="material-symbols-outlined">chat</span>
              WHATSAPP
            </a>
            <a
              className="text-white hover:text-[#e61c23] transition-colors flex items-center gap-2 text-xs font-headline uppercase tracking-widest"
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Maps"
            >
              <span className="material-symbols-outlined">location_on</span>
              MAPS
            </a>
          </div>
        </Reveal>

        <Reveal direction="up" delay={80} className="space-y-3">
          <h4 className="text-[#e61c23] font-headline font-bold uppercase tracking-widest text-xs mb-6">
            LOCATION &amp; HOURS
          </h4>
          <p className="text-[#e7bdb8] font-body text-sm tracking-wide uppercase leading-relaxed">
            {BRAND_INFO.addressLine1}
            <br />
            {BRAND_INFO.addressLine2}
          </p>
          <p className="text-white font-label text-xs tracking-widest uppercase pt-2">
            UNISEX: {BRAND_INFO.hours.unisex}
          </p>
          <p className="text-secondary-container font-label text-xs tracking-widest uppercase">
            LADIES ONLY: {BRAND_INFO.hours.ladies}
          </p>
          <div className="pt-2 space-y-1">
            {BRAND_INFO.phones.map((p) => (
              <a
                key={p.raw}
                href={`tel:+${p.raw}`}
                className="block text-[#e7bdb8] font-body text-sm tracking-widest uppercase hover:text-white transition-colors"
              >
                {p.display}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal direction="up" delay={160} className="space-y-4">
          <h4 className="text-[#e61c23] font-headline font-bold uppercase tracking-widest text-xs mb-6">
            PROGRAMS &amp; PAGES
          </h4>
          <Link
            className="block text-[#e7bdb8] font-body text-sm tracking-widest uppercase hover:text-[#e61c23] transition-colors opacity-80 hover:opacity-100"
            to="/about"
          >
            ABOUT QUARAA&apos;Z
          </Link>
          <Link
            className="block text-[#e7bdb8] font-body text-sm tracking-widest uppercase hover:text-[#e61c23] transition-colors opacity-80 hover:opacity-100"
            to="/gallery"
          >
            GALLERY
          </Link>
          <Link
            className="block text-[#e7bdb8] font-body text-sm tracking-widest uppercase hover:text-[#e61c23] transition-colors opacity-80 hover:opacity-100"
            to="/events"
          >
            GRAND OPENING EVENTS
          </Link>
          <Link
            className="block text-[#e7bdb8] font-body text-sm tracking-widest uppercase hover:text-[#e61c23] transition-colors opacity-80 hover:opacity-100"
            to="/contact"
          >
            CONTACT &amp; GOOGLE MAP
          </Link>
        </Reveal>

        <Reveal direction="up" delay={240} className="space-y-4">
          <h4 className="text-[#e61c23] font-headline font-bold uppercase tracking-widest text-xs mb-6">
            OPENING UPDATES
          </h4>
          {subscribed ? (
            <div className="bg-surface-container-low p-4 border-l-2 border-secondary-container">
              <p className="text-secondary-container font-headline font-bold text-xs uppercase tracking-widest">
                SPOT RESERVED
              </p>
              <p className="text-on-surface-variant text-xs mt-1">
                We&apos;ll send your Grand Opening ₹999 pass details shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex border-b border-surface-bright pb-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm font-body tracking-widest w-full uppercase text-white placeholder:text-on-surface-variant/40"
                placeholder="ENTER EMAIL FOR OFFER"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-primary-container hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
          )}
          <a
            href={BRAND_INFO.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-secondary-container font-label text-xs tracking-widest uppercase hover:underline pt-2"
          >
            GET DIRECTIONS (MADURAI-16)
            <span className="material-symbols-outlined text-sm">north_east</span>
          </a>
        </Reveal>
      </div>

      <div className="px-6 md:px-12 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center max-w-[1920px] mx-auto gap-4">
        <span className="text-[#e7bdb8] font-body text-xs tracking-widest uppercase">
          © 2026 {BRAND_INFO.fullName}. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-8">
          <span className="text-[#e7bdb8] text-xs font-headline font-bold uppercase">
            SS COLONY • MADURAI - 16 • INDIA
          </span>
        </div>
      </div>
    </footer>
  );
}
