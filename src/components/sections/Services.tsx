import { motion } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';

const services = [
  { num: '01', name: 'Signature Haircut', desc: 'Precision cut tailored to your face shape and style preferences', price: '₹80 onwards' },
  { num: '02', name: 'Royal Hot Shave', desc: 'Hot towel treatment with straight razor finish for the smoothest shave', price: '₹60 onwards' },
  { num: '03', name: 'Beard Sculpt & Shape', desc: 'Designer beard styling, shaping, and contouring — all styles welcome', price: '₹50 onwards' },
  { num: '04', name: 'Head Massage & Spa', desc: 'Herbal oil deep relaxation massage to relieve stress and rejuvenate', price: '₹80 onwards' },
  { num: '05', name: 'Premium Facial', desc: 'Deep cleanse, exfoliation, scrub, and hydration for radiant skin', price: '₹120 onwards' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const Services = () => (
  <section id="services" className="py-24 md:py-32 bg-background noise-overlay relative">
    {/* Gold grid lines */}
    <div className="absolute inset-0 opacity-[0.03]"
      style={{ backgroundImage: 'linear-gradient(hsl(42,52%,54%) 1px, transparent 1px), linear-gradient(90deg, hsl(42,52%,54%) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— SERVICES —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          Services <em className="gold-text not-italic">Fit for Royalty</em>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {services.map((s, i) => (
          <motion.div
            key={s.num}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="group relative bg-card gold-border p-6 h-full hover:bg-card/80 transition-colors duration-300"
          >
            <span className="font-bebas text-sm gold-text opacity-50">{s.num}</span>
            <h3 className="font-playfair text-xl cream-text mt-2 mb-3">{s.name}</h3>
            <p className="text-foreground/60 text-sm mb-6 leading-relaxed">{s.desc}</p>
            <p className="font-playfair italic text-lg gold-text">{s.price}</p>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
