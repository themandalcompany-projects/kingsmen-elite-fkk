import { motion } from 'framer-motion';
import { useState, useCallback, useEffect, useRef } from 'react';
import CrownLogo from '../CrownLogo';
import { useLanguage } from '../../i18n/LanguageContext';

const KINGSMEN_LETTERS = 'KINGSMEN'.split('');

/* Tiny sparkle particles behind KINGSMEN */
const SPARKLE_COUNT = 18;
interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

const generateSparkles = (): Sparkle[] =>
  Array.from({ length: SPARKLE_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 3,
    delay: Math.random() * 4,
    duration: 2 + Math.random() * 3,
  }));

const Hero = () => {
  const { t } = useLanguage();
  const scrollToServices = () => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToBooking = () => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: y * -3, y: x * 4 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background noise-overlay"
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {/* Gold glow */}
      <div className="absolute inset-0 gold-glow pointer-events-none" />

      {/* Floating scissors SVG */}
      <svg className="absolute top-20 right-16 w-20 h-20 opacity-[0.06] float-animation" viewBox="0 0 100 100" fill="hsl(42,52%,54%)">
        <path d="M30 20 C20 30, 15 50, 35 55 L50 50 L30 20Z"/>
        <path d="M70 20 C80 30, 85 50, 65 55 L50 50 L70 20Z"/>
        <circle cx="33" cy="30" r="8" fill="none" stroke="hsl(42,52%,54%)" strokeWidth="2"/>
        <circle cx="67" cy="30" r="8" fill="none" stroke="hsl(42,52%,54%)" strokeWidth="2"/>
      </svg>

      {/* Comb SVG */}
      <svg className="absolute bottom-32 left-20 w-16 h-16 opacity-[0.05] float-animation" style={{ animationDelay: '3s' }} viewBox="0 0 100 100" fill="hsl(42,52%,54%)">
        <rect x="10" y="30" width="80" height="12" rx="2"/>
        <rect x="15" y="42" width="3" height="20" rx="1"/>
        <rect x="25" y="42" width="3" height="20" rx="1"/>
        <rect x="35" y="42" width="3" height="20" rx="1"/>
        <rect x="45" y="42" width="3" height="20" rx="1"/>
        <rect x="55" y="42" width="3" height="20" rx="1"/>
        <rect x="65" y="42" width="3" height="20" rx="1"/>
        <rect x="75" y="42" width="3" height="20" rx="1"/>
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center px-4" style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
      }}>
        {/* Crown Icon with shimmer pulse */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-6 relative"
        >
          {/* Glow pulse behind crown */}
          <motion.div
            className="absolute inset-0 rounded-full blur-xl"
            style={{ 
              background: 'radial-gradient(circle, hsl(var(--gold) / 0.4) 0%, transparent 70%)',
              transform: 'scale(1.5)',
            }}
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
              scale: [1.3, 1.6, 1.3],
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <CrownLogo className="w-20 h-20 relative z-10" />
        </motion.div>

        {/* NEW SONA — fades and rises first */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
          <span className="font-playfair text-sm md:text-base tracking-[0.35em] cream-text">NEW SONA</span>
        </motion.div>

        {/* KINGSMEN — letter by letter drop with bounce + sparkles */}
        <div className="relative flex justify-center flex-wrap my-2">
          {/* Sparkle layer behind text */}
          <div className="absolute inset-0 -inset-x-8 -inset-y-4 pointer-events-none overflow-hidden" aria-hidden>
            {generateSparkles().map((s) => (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  background: 'hsl(var(--gold))',
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
                transition={{
                  duration: s.duration,
                  delay: 1.8 + s.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
          {KINGSMEN_LETTERS.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: -60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.9 + i * 0.08,
                type: 'spring',
                stiffness: 300,
                damping: 15,
              }}
              className="relative z-10 font-cinzel font-bold cream-text text-[2.6rem] md:text-7xl lg:text-8xl tracking-[0.15em] leading-none"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Gold underline sweeps in after letters land */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 1.7, ease: 'easeOut' }}
          className="mx-auto w-48 md:w-72 h-[2px] bg-primary origin-left mb-3"
        />

        {/* THE BARBER SHOP — quiet fade last */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 2.0 }}>
          <span className="font-jost font-light text-xs md:text-sm tracking-[0.5em] text-foreground/50">THE BARBER SHOP</span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.3 }}
          className="font-playfair italic text-base md:text-xl text-foreground/70 mb-4 max-w-xl mx-auto mt-8">
          {t('hero.tagline')}
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 2.5 }}
          className="text-xs text-foreground/50 mb-12 max-w-md mx-auto">
          {t('hero.subtitle')}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={scrollToBooking}
            className="px-8 py-3 bg-primary text-primary-foreground font-bebas tracking-[0.2em] text-lg hover:brightness-110 transition-all">
            {t('hero.cta.book')}
          </button>
          <button onClick={scrollToServices}
            className="px-8 py-3 border border-primary text-primary font-bebas tracking-[0.2em] text-lg hover:bg-primary/10 transition-all">
            {t('hero.cta.see')}
          </button>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 2.9 }}
          className="text-[11px] text-foreground/40 mt-3 font-playfair italic">
          {t('hero.note')}
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator">
        <span className="font-bebas text-xs tracking-[0.3em] gold-text">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
