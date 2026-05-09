import { useState, useEffect } from 'react';
import CrownLogo from './CrownLogo';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.gallery'), href: '#gallery' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.book'), href: '#booking' },
    { label: t('nav.loyalty'), href: '#loyalty' },
    { label: t('nav.contact'), href: '#location' },
  ];

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-background/90 backdrop-blur-md border-b gold-border' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <button onClick={() => scrollTo('#hero')} className="flex items-center gap-3">
          <CrownLogo className="w-8 h-8" />
          <div className="flex flex-col items-start gap-0">
            <span className="font-playfair text-[7px] tracking-[0.25em] cream-text leading-none">NEW SONA</span>
            <span className="font-cinzel text-sm tracking-[0.15em] cream-text leading-none font-bold">KINGSMEN</span>
            <span className="font-jost font-light text-[5px] tracking-[0.35em] text-foreground/50 leading-none">THE BARBER SHOP</span>
          </div>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)}
              className="font-bebas tracking-[0.15em] text-sm cream-text hover:text-primary transition-colors">
              {l.label}
            </button>
          ))}
          <LanguageToggle />
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
        <LanguageToggle />
        <button onClick={() => setMenuOpen(!menuOpen)} className="gold-text p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6L18 18M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t gold-border px-6 py-6 flex flex-col gap-4">
          {links.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)}
              className="font-bebas tracking-[0.15em] text-lg cream-text hover:text-primary transition-colors text-left">
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
