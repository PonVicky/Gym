import { FormEvent, useState } from 'react';
import Reveal from '../components/Reveal';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/quaraazData';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('GRAND OPENING ₹999 OFFER');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const whatsappText = `Hi ${BRAND_INFO.fullName}!%0AName: ${fullName || 'Guest'}%0APhone: ${
    phone || 'Not provided'
  }%0AInquiry: ${subject}%0AMessage: ${message || 'I would like to join!'}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div>
      {/* Hero / Title Section */}
      <header className="pt-36 md:pt-48 pb-12 px-6 md:px-12 max-w-[1920px] mx-auto overflow-hidden">
        <div className="relative">
          <h1 className="text-[5rem] sm:text-[8rem] md:text-[12rem] font-headline font-black leading-[0.8] tracking-tighter uppercase opacity-10 absolute -left-4 md:-left-10 -top-6 md:-top-10 pointer-events-none select-none">
            CONTACT
          </h1>
          <Reveal immediate direction="left" className="relative z-10 pl-4 border-l-8 border-primary-container">
            <span className="font-label text-secondary-container tracking-[0.3em] uppercase block mb-4 text-xs md:text-sm font-bold">
              GRAND OPENING {BRAND_INFO.openingDate} • SS COLONY, MADURAI
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-headline font-bold tracking-tighter uppercase leading-tight">
              REDEFINE YOUR <br />
              <span className="text-primary-container italic kinetic-text">STRENGTH.</span>
            </h2>
          </Reveal>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-[1920px] mx-auto px-6 md:px-12 pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Form Section */}
        <Reveal direction="left" className="lg:col-span-7 bg-surface-container-low p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 blur-[120px] rounded-full pointer-events-none" />
          <h3 className="text-2xl md:text-3xl font-headline font-bold uppercase mb-10 md:mb-12 tracking-tighter flex items-center gap-4">
            <span className="w-12 h-[2px] bg-primary-container" />
            SEND MESSAGE / ENQUIRE
          </h3>

          {sent ? (
            <div className="py-12 space-y-6 bg-surface-container-lowest p-8 border-l-4 border-secondary-container">
              <span className="font-label text-xs uppercase tracking-[0.3em] text-secondary-container font-bold block">
                INQUIRY LOGGED
              </span>
              <h4 className="font-headline text-3xl font-black uppercase tracking-tighter">
                MESSAGE RECEIVED BY {BRAND_INFO.name}
              </h4>
              <p className="text-on-surface-variant leading-relaxed">
                Thank you, <span className="text-white font-bold">{fullName}</span>. Your{' '}
                <span className="text-white font-bold">{subject}</span> inquiry is ready. For the
                fastest response, send it straight to our WhatsApp desk!
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] text-white font-headline font-black uppercase px-8 py-4 tracking-widest hover:brightness-110 transition-all inline-flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">chat</span>
                  SEND ON WHATSAPP NOW
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFullName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="bg-primary-container text-on-primary-container font-headline font-bold uppercase px-8 py-4 tracking-widest hover:bg-inverse-primary transition-colors"
                >
                  NEW MESSAGE
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant mb-2 transition-colors group-focus-within:text-primary-container">
                    Full Name
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-surface-container-lowest border-0 border-b-2 border-transparent focus:outline-none focus:ring-0 focus:border-primary-container py-4 px-6 text-on-surface transition-all placeholder:text-on-surface/20"
                    placeholder="YOUR FULL NAME"
                    type="text"
                  />
                </div>
                <div className="group">
                  <label className="block font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant mb-2 transition-colors group-focus-within:text-primary-container">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-surface-container-lowest border-0 border-b-2 border-transparent focus:outline-none focus:ring-0 focus:border-primary-container py-4 px-6 text-on-surface transition-all placeholder:text-on-surface/20"
                    placeholder="+91 89250 12713"
                    type="tel"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant mb-2 transition-colors group-focus-within:text-primary-container">
                  Program / Inquiry Type
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-transparent focus:outline-none focus:ring-0 focus:border-primary-container py-4 px-6 text-on-surface transition-all"
                >
                  <option>GRAND OPENING ₹999 OFFER</option>
                  <option>GYM MEMBERSHIP</option>
                  <option>YOGA / DANCE / ZUMBA</option>
                  <option>BOXING TRAINING</option>
                  <option>LADIES EXCLUSIVE BATCH (10:30 AM – 3:30 PM)</option>
                </select>
              </div>

              <div className="group">
                <label className="block font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant mb-2 transition-colors group-focus-within:text-primary-container">
                  Your Message
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-transparent focus:outline-none focus:ring-0 focus:border-primary-container py-4 px-6 text-on-surface transition-all placeholder:text-on-surface/20 resize-none"
                  placeholder="ASK ABOUT MEMBERSHIP, LADIES TIMINGS, OR TRIAL SESSIONS..."
                  rows={5}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-primary-container text-on-primary-container font-headline font-black px-10 md:px-14 py-5 tracking-tighter uppercase flex items-center justify-center gap-4 hover:bg-inverse-primary transition-all group"
                  type="submit"
                >
                  DISPATCH MESSAGE
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                    arrow_forward
                  </span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${BRAND_INFO.fullName}! Name: ${fullName || 'Visitor'}, Phone: ${
                      phone || 'N/A'
                    }, Topic: ${subject}. ${message}`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white font-headline font-black px-8 py-5 tracking-tighter uppercase flex items-center justify-center gap-3 transition-all"
                >
                  <span className="material-symbols-outlined">chat</span>
                  SEND VIA WHATSAPP
                </a>
              </div>
            </form>
          )}
        </Reveal>

        {/* Info & Google Map Section */}
        <Reveal direction="right" delay={120} className="lg:col-span-5 space-y-10 md:space-y-12">
          {/* Contact Details Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-high p-8 group hover:bg-surface-bright transition-colors">
              <span className="material-symbols-outlined material-symbols-filled text-primary-container text-4xl mb-4 block">
                location_on
              </span>
              <h4 className="font-headline font-bold text-xl uppercase mb-4 tracking-tighter">
                SS Colony HQ
              </h4>
              <p className="text-on-surface-variant font-body leading-relaxed text-sm">
                No.52, Janaki Narayanan St,
                <br />
                SS Colony, DTDC courier upstairs,
                <br />
                Madurai - 16.
              </p>
            </div>

            <div className="bg-surface-container-high p-8 group hover:bg-surface-bright transition-colors">
              <span className="material-symbols-outlined material-symbols-filled text-primary-container text-4xl mb-4 block">
                schedule
              </span>
              <h4 className="font-headline font-bold text-xl uppercase mb-4 tracking-tighter">
                Working Hours
              </h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-on-surface-variant block text-xs uppercase">UNISEX</span>
                  <span className="text-white font-bold">{BRAND_INFO.hours.unisex}</span>
                </div>
                <div>
                  <span className="text-secondary-container block text-xs uppercase font-bold">
                    EXCLUSIVELY FOR LADIES
                  </span>
                  <span className="text-secondary-container font-bold">
                    {BRAND_INFO.hours.ladies}
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 bg-surface-container-high p-8 flex flex-wrap gap-8 items-center group hover:bg-surface-bright transition-colors">
              <div className="flex-1 min-w-[200px]">
                <h4 className="font-headline font-bold text-xl uppercase mb-4 tracking-tighter">
                  Direct Channels
                </h4>
                <div className="space-y-3">
                  {BRAND_INFO.phones.map((p) => (
                    <a
                      key={p.raw}
                      className="flex items-center gap-3 text-on-surface hover:text-primary-container transition-colors font-medium"
                      href={`tel:+${p.raw}`}
                    >
                      <span className="material-symbols-outlined text-primary-container">call</span>
                      {p.display}
                    </a>
                  ))}
                  <a
                    className="flex items-center gap-3 text-on-surface hover:text-[#25D366] transition-colors font-medium pt-2"
                    href={buildWhatsAppUrl(
                      `Hi ${BRAND_INFO.fullName}! I'd like to enquire about membership and the ₹999 Grand Opening offer.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="material-symbols-outlined text-[#25D366]">chat</span>
                    Chat on WhatsApp (+91 89250 12713)
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Integration */}
          <div className="bg-surface-container-lowest overflow-hidden relative border-4 border-surface-container-high hover:border-primary-container transition-colors">
            <div className="h-[340px] md:h-[380px] w-full relative">
              <iframe
                title="Quaraa'z Fitness & Yoga Location - Madurai-16"
                src={BRAND_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="bg-surface-container-high px-6 py-4 flex items-center justify-between gap-4">
              <span className="font-headline font-bold text-xs uppercase tracking-widest text-white">
                {BRAND_INFO.fullName} • SS Colony
              </span>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-secondary-container font-headline font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:underline"
              >
                OPEN GOOGLE MAPS
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
