import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from '../ScrollReveal';

const images = [
  { src: '/images/salon-reception.jpg', label: 'Reception', className: 'md:row-span-2' },
  { src: '/images/salon-mural-wall.jpg', label: 'The Mural Wall', className: '' },
  { src: '/images/salon-barber-floor.jpg', label: 'The Barber Floor', className: '' },
  { src: '/images/salon-statement-wall.jpg', label: 'The Statement Wall', className: '' },
];

const GalleryImage = ({ img }: { img: typeof images[0] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={ref} className={`group relative overflow-hidden ${img.className}`}
      style={{ minHeight: img.className.includes('row-span') ? '500px' : '240px' }}>
      <motion.img src={img.src} alt={img.label} style={{ y }}
        className="w-full h-[115%] object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent
        opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 border border-transparent group-hover:border-primary/40 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
        <span className="font-bebas tracking-[0.2em] text-sm gold-text">{img.label}</span>
      </div>
    </div>
  );
};

const Gallery = () => (
  <section id="gallery" className="py-24 md:py-32 bg-background noise-overlay">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— THE KINGDOM —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          Step Inside <em className="gold-text not-italic">Kingsmen</em>
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {images.map((img) => (
            <GalleryImage key={img.label} img={img} />
          ))}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default Gallery;
