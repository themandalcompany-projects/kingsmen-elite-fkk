import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';

const useCountUp = (end: number, duration = 1.5, inView: boolean) => {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return count;
};

const StatCounter = ({ number, suffix, label, decimals = 0 }: { number: number; suffix: string; label: string; decimals?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(number, 1.5, inView);

  const display = decimals > 0 ? (count / Math.pow(10, decimals)).toFixed(decimals) : count;

  return (
    <div ref={ref} className="text-center">
      <div className="font-playfair text-3xl md:text-4xl font-bold gold-text">
        {display}{suffix}
      </div>
      <div className="font-bebas tracking-[0.15em] text-sm text-foreground/60 mt-1">{label}</div>
    </div>
  );
};

const stats = [
  { number: 500, suffix: '+', label: 'Happy Clients', decimals: 0 },
  { number: 8, suffix: '+', label: 'Expert Services', decimals: 0 },
  { number: 48, suffix: '★', label: 'Rating', decimals: 1 },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-32 bg-wood-dark wood-texture-bg noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <ScrollReveal>
            <div className="relative">
              <div className="absolute -inset-3 gold-border opacity-40" />
              <div className="absolute -inset-6 border border-primary/10" />
              <div className="relative aspect-[3/4] overflow-hidden">
                <motion.img style={{ y: imageY }} src="/images/salon-barber-floor.jpg" alt="New Sona Kingsmen premium barber chairs"
                  className="w-full h-[120%] object-cover" loading="lazy" />
              </div>
              {/* Est badge */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary flex items-center justify-center">
                <div className="text-center">
                  <span className="font-cinzel text-primary-foreground text-xs block">Est.</span>
                  <span className="font-cinzel text-primary-foreground text-lg font-bold">2024</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Text */}
          <div>
            <ScrollReveal delay={0.1}>
              <p className="section-label mb-4">— OUR STORY —</p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl cream-text mb-6">
                Crafted for the <em className="gold-text not-italic">Modern King</em>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                You leave New Sona Kingsmen not just looking different — you leave feeling different. Our barbers
                don't just cut hair. They study your face, understand your lifestyle, and craft a look
                that works for you every day.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <p className="text-foreground/70 mb-10 leading-relaxed">
                From our hand-drawn mural wall to the quilted leather chairs with gold-tone frames,
                every detail has been curated to create an atmosphere of rustic luxury. Whether it's a
                precision fade, a straight-razor shave, or our signature King's Package — you walk out
                feeling like the king you are.
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.5}>
              <div className="flex items-center gap-6 md:gap-10">
                {stats.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-6 md:gap-10">
                    <StatCounter number={s.number} suffix={s.suffix} label={s.label} decimals={s.decimals} />
                    {i < stats.length - 1 && (
                      <div className="w-px h-12 bg-primary/30" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
