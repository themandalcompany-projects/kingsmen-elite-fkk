import CrownLogo from '../CrownLogo';

const Footer = () => {
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-secondary border-t border-primary/20 noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <CrownLogo className="w-10 h-10" />
              <div className="flex flex-col items-start gap-0">
                <span className="font-playfair text-[10px] tracking-[0.3em] cream-text leading-none">NEW SONA</span>
                <span className="font-cinzel text-lg tracking-[0.15em] cream-text leading-none font-bold">KINGSMEN</span>
                <span className="font-jost font-light text-[7px] tracking-[0.4em] text-foreground/50 leading-none">THE BARBER SHOP</span>
              </div>
            </div>
            <p className="text-foreground/40 text-xs mt-3">
              The Barber Shop · NTPC More, Nabarun · Farakka · Murshidabad
            </p>
            <p className="font-playfair italic text-foreground/50 text-sm mt-3">
              "Walk In. Walk Out Looking Like The Best Version of Yourself."
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-bebas tracking-[0.2em] cream-text mb-4">QUICK LINKS</p>
            <div className="space-y-2">
              {['#about', '#gallery', '#services', '#booking', '#faq', '#location'].map(h => (
                <button key={h} onClick={() => scrollTo(h)}
                  className="block text-foreground/50 hover:text-primary text-sm transition-colors capitalize">
                  {h.replace('#', '')}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="font-bebas tracking-[0.2em] cream-text mb-4">SERVICES</p>
            <div className="space-y-2 text-sm text-foreground/50">
              <p>Signature Haircut</p>
              <p>Royal Hot Shave</p>
              <p>Beard Sculpt & Shape</p>
              <p>Head Massage & Spa</p>
              <p>Premium Facial</p>
              <p>The King's Package</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-primary/10 text-center">
          <p className="text-foreground/30 text-xs">
            © {new Date().getFullYear()} New Sona Kingsmen. All rights reserved. NTPC More, Nabarun, Near Union Bank, Farakka, Murshidabad — 742236, West Bengal, India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
