import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_INFO } from '../data/quaraazData';

interface NavbarProps {
  onOpenJoinModal: (initialSubject?: string) => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'HOME', icon: 'home', end: true },
  { to: '/about', label: 'ABOUT', icon: 'fitness_center' },
  { to: '/gallery', label: 'GALLERY', icon: 'grid_view' },
  { to: '/events', label: 'EVENTS', icon: 'event' },
  { to: '/contact', label: 'CONTACT', icon: 'chat' },
];

export default function Navbar({ onOpenJoinModal }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md shadow-[0_4px_30px_rgba(230,28,35,0.04)]">
        <div className="flex justify-between items-center px-6 md:px-12 py-3 md:py-3.5 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden text-[#e61c23] hover:text-white transition-colors p-1"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <Link to="/" className="flex items-center group" aria-label={BRAND_INFO.fullName}>
              <img
                src="/logo.png"
                alt={BRAND_INFO.fullName}
                className="h-11 sm:h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_12px_rgba(255,219,60,0.18)] group-hover:scale-[1.03] transition-transform duration-300"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-10 lg:space-x-12">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive
                    ? 'font-headline uppercase tracking-tighter font-bold text-[#e61c23] border-b-2 border-[#e61c23] pb-1 transition-all duration-300'
                    : 'font-headline uppercase tracking-tighter font-bold text-[#e7bdb8] hover:text-[#ffdb3c] transition-colors pb-1 border-b-2 border-transparent'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenJoinModal('GRAND OPENING ₹999 OFFER')}
            className="bg-primary-container text-on-primary-container font-headline font-bold px-5 py-2.5 md:px-8 md:py-3 text-xs sm:text-sm md:text-base tracking-tighter scale-95 active:scale-90 hover:bg-inverse-primary transition-all uppercase rounded-DEFAULT"
          >
            JOIN @ ₹999
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm md:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="fixed inset-y-0 left-0 z-[80] h-full w-80 bg-[#131313] shadow-[20px_0_60px_-15px_rgba(230,28,35,0.2)] flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                <img
                  src="/logo.png"
                  alt={BRAND_INFO.fullName}
                  className="h-12 w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="text-on-surface-variant hover:text-white p-1"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <nav className="flex flex-col divide-y divide-white/5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? 'bg-[#e61c23] text-white font-bold px-8 py-5 flex items-center gap-4 font-headline uppercase tracking-widest text-sm'
                        : 'text-[#e7bdb8] px-8 py-5 flex items-center gap-4 font-headline uppercase tracking-widest text-sm hover:bg-[#353534] transition-all'
                    }
                  >
                    <span className="material-symbols-outlined">{item.icon}</span>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="p-6 border-t border-white/5 space-y-3">
              <div className="text-[11px] font-label uppercase tracking-widest text-secondary-container font-bold">
                Grand Opening: {BRAND_INFO.openingDate}
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenJoinModal('GRAND OPENING ₹999 OFFER');
                }}
                className="w-full action-gradient text-on-primary-container font-headline font-black uppercase py-4 tracking-widest text-sm"
              >
                CLAIM ₹999 OFFER
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
