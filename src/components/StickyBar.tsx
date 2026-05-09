import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '91XXXXXXXXXX';

const StickyBar = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('stickyBarDismissed') === 'true');

  useEffect(() => {
    if (dismissed) return;
    const hero = document.getElementById('hero');
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem('stickyBarDismissed', 'true');
  };

  if (dismissed || !visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-primary"
      style={{
        backgroundColor: 'hsl(24 18% 8%)',
        height: '56px',
        animation: 'slideUp 0.4s ease forwards',
      }}
    >
      <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>

      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-4">
        {/* Left - location */}
        <div className="hidden md:flex items-center gap-1.5 text-muted-foreground text-xs shrink-0">
          <span>📍</span>
          <span className="font-jost">NTPC More, Farakka</span>
        </div>

        {/* Center - buttons */}
        <div className="flex items-center gap-3 mx-auto md:mx-0">
          <a href="tel:+91XXXXXXXXXX"
            className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary font-bebas tracking-[0.15em] text-sm hover:bg-primary/10 transition-all">
            📞 Call Now
          </a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-primary-foreground font-bebas tracking-[0.15em] text-sm hover:brightness-110 transition-all">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.613.613l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.591-.838-6.313-2.236l-.44-.363-3.096 1.038 1.038-3.096-.363-.44A9.962 9.962 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            Book on WhatsApp
          </a>
        </div>

        {/* Right - hours */}
        <div className="hidden md:flex items-center gap-1.5 text-xs shrink-0">
          <span className="text-muted-foreground">Today</span>
          <span className="gold-text font-bebas tracking-wider">Open: 9AM–9PM</span>
        </div>

        {/* Close */}
        <button onClick={handleDismiss}
          className="absolute top-1 right-2 text-muted-foreground hover:text-foreground text-lg leading-none transition-colors"
          aria-label="Dismiss">
          ×
        </button>
      </div>
    </div>
  );
};

export default StickyBar;
