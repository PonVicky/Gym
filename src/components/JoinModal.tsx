import { FormEvent, useEffect, useState } from 'react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/quaraazData';

interface JoinModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export default function JoinModal({
  isOpen,
  initialSubject = 'GRAND OPENING ₹999 OFFER',
  onClose,
}: JoinModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(initialSubject);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setGoal(initialSubject);
    setSubmitted(false);
  }, [initialSubject, isOpen]);

  if (!isOpen) return null;

  const whatsappMessage = `Hi ${BRAND_INFO.fullName}! I want to register for: ${goal}.${
    name.trim() ? ` Name: ${name.trim()}.` : ''
  }${phone.trim() ? ` Phone: ${phone.trim()}.` : ''} (Grand Opening 13/12/2026)`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface-container-low p-8 md:p-12 relative shadow-[0_0_60px_rgba(230,28,35,0.15)] border-t-4 border-primary-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-6 right-6 text-on-surface-variant hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-6">
            <div className="w-16 h-16 bg-secondary-container text-on-secondary-container mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">verified</span>
            </div>
            <div>
              <span className="font-label text-xs uppercase tracking-[0.3em] text-secondary-container block mb-2">
                GRAND OPENING 13/12/2026
              </span>
              <h3 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter">
                WELCOME TO {BRAND_INFO.name}, {name.toUpperCase()}
              </h3>
            </div>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto leading-relaxed">
              Your request for <span className="text-white font-bold">{goal}</span> is logged.
              Tap below to confirm immediately with our SS Colony desk on WhatsApp!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white font-headline font-black uppercase px-8 py-4 tracking-widest hover:brightness-110 transition-all inline-flex items-center justify-center gap-2 text-sm"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                CONFIRM ON WHATSAPP
              </a>
              <button
                type="button"
                onClick={onClose}
                className="border border-outline-variant text-white font-headline font-bold uppercase px-8 py-4 tracking-widest hover:bg-surface-bright transition-colors text-sm"
              >
                DONE
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-block bg-secondary-container text-on-secondary-container px-3 py-1 font-label text-[11px] font-bold uppercase tracking-widest mb-3">
              GRAND OPENING • {BRAND_INFO.openingDate} • {BRAND_INFO.openingOffer}
            </div>
            <h3 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2">
              JOIN <span className="text-primary-container">{BRAND_INFO.name}</span> TODAY
            </h3>
            <p className="text-on-surface-variant text-sm mb-8">
              {BRAND_INFO.tagline} — Lock in our Grand Opening {BRAND_INFO.openingOffer} offer at SS
              Colony, Madurai.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="YOUR NAME"
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant/40 focus:outline-none focus:border-primary-container py-3.5 px-4 text-on-surface placeholder:text-on-surface/25"
                />
              </div>

              <div>
                <label className="block font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 89250 12713"
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant/40 focus:outline-none focus:border-primary-container py-3.5 px-4 text-on-surface placeholder:text-on-surface/25"
                />
              </div>

              <div>
                <label className="block font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">
                  Select Program / Batch
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant/40 focus:outline-none focus:border-primary-container py-3.5 px-4 text-on-surface"
                >
                  <option>GRAND OPENING ₹999 OFFER</option>
                  <option>GYM (UNISEX 5AM – 10PM)</option>
                  <option>YOGA</option>
                  <option>DANCE</option>
                  <option>ZUMBA</option>
                  <option>BOXING</option>
                  <option>LADIES EXCLUSIVE (10:30 AM – 3:30 PM)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="action-gradient text-on-primary-container font-headline font-black uppercase py-4 tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  RESERVE SLOT
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-white font-headline font-black uppercase py-4 tracking-wider transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  WHATSAPP DIRECT
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
