import { useRef, useState, useCallback, useEffect } from 'react';
import ScrollReveal from '../ScrollReveal';

interface SliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

const DragSlider = ({ beforeSrc, afterSrc, beforeLabel = 'BEFORE', afterLabel = 'AFTER' }: SliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => updatePosition(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      updatePosition(e.touches[0].clientX);
    };
    const onUp = () => setIsDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, [isDragging, updatePosition]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden select-none cursor-col-resize gold-border"
      style={{ aspectRatio: '4/3' }}
      onMouseDown={(e) => { setIsDragging(true); updatePosition(e.clientX); }}
      onTouchStart={(e) => { setIsDragging(true); updatePosition(e.touches[0].clientX); }}
    >
      {/* After image (full) */}
      <img src={afterSrc} alt={afterLabel} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />

      {/* Before image (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img src={beforeSrc} alt={beforeLabel} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${containerRef.current ? containerRef.current.offsetWidth : 100}px`, maxWidth: 'none' }} />
      </div>

      {/* Divider line */}
      <div className="absolute top-0 bottom-0 w-[2px] bg-primary z-10" style={{ left: `${position}%`, transform: 'translateX(-1px)' }}>
        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10
          rounded-full bg-primary border-2 border-primary-foreground flex items-center justify-center shadow-lg">
          <span className="text-primary-foreground text-xs font-bold">⟺</span>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-3 left-3 z-10">
        <span className="font-bebas tracking-[0.2em] text-sm cream-text bg-background/60 px-2 py-1">{beforeLabel}</span>
      </div>
      <div className="absolute bottom-3 right-3 z-10">
        <span className="font-bebas tracking-[0.2em] text-sm gold-text bg-background/60 px-2 py-1">{afterLabel}</span>
      </div>
    </div>
  );
};

const sliders = [
  { before: '/images/salon-mural-wall.jpg', after: '/images/salon-barber-floor.jpg', title: 'Classic Fade Transformation' },
  { before: '/images/salon-reception.jpg', after: '/images/salon-statement-wall.jpg', title: 'Beard Sculpt Transformation' },
];

const BeforeAfter = () => (
  <section className="py-24 md:py-32 bg-background noise-overlay">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— THE TRANSFORMATION —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          See the <em className="gold-text not-italic">Kingsmen</em> Difference
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sliders.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 0.2}>
            <p className="font-bebas tracking-[0.15em] text-sm gold-text mb-3 text-center">{s.title}</p>
            <DragSlider beforeSrc={s.before} afterSrc={s.after} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default BeforeAfter;
