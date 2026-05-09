import ScrollReveal from '../ScrollReveal';
import { Check } from 'lucide-react';

const combos = [
  {
    name: 'The Classic Combo',
    items: ['Haircut', 'Shave'],
    price: '₹120',
    originalPrice: '₹140',
    savings: 'Save ₹20',
    best: false,
  },
  {
    name: "The Gentleman's Ritual",
    items: ['Haircut', 'Beard Sculpt', 'Head Massage'],
    price: '₹180',
    originalPrice: '₹210',
    savings: 'Save ₹30',
    best: false,
  },
  {
    name: "The King's Package",
    items: ['Haircut', 'Beard Sculpt', 'Premium Facial', 'Head Massage'],
    price: '₹299',
    originalPrice: '₹350',
    savings: 'Save ₹51',
    best: true,
  },
];

const ComboDeals = () => (
  <section className="py-24 md:py-32 bg-secondary noise-overlay relative">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— COMBO DEALS —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          More Value, More <em className="gold-text not-italic">Savings</em>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {combos.map((combo, i) => (
          <ScrollReveal key={combo.name} delay={i * 0.15}>
            <div className="group relative bg-card gold-border p-6 md:p-8 h-full
              hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 overflow-hidden">
              {/* Gold top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

              {/* Savings badge */}
              {!combo.best && (
                <div className="absolute top-3 right-3 bg-primary/15 border border-primary/30 px-3 py-1 rounded-sm">
                  <span className="font-bebas tracking-[0.15em] text-xs gold-text">{combo.savings}</span>
                </div>
              )}

              {/* Best value ribbon */}
              {combo.best && (
                <div className="absolute top-0 right-0 overflow-hidden w-24 h-24">
                  <div className="absolute top-[10px] right-[-30px] bg-primary px-8 py-1 rotate-45 shadow-md">
                    <span className="font-bebas tracking-[0.15em] text-[10px] text-primary-foreground whitespace-nowrap">
                      BEST VALUE
                    </span>
                  </div>
                </div>
              )}

              <h3 className="font-playfair text-xl md:text-2xl cream-text mb-6 pr-16">{combo.name}</h3>

              <ul className="space-y-3 mb-8">
                {combo.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground/70 text-sm font-jost">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-baseline gap-3">
                <span className="font-playfair italic text-3xl gold-text">{combo.price}</span>
                <span className="text-muted-foreground line-through text-sm">{combo.originalPrice}</span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ComboDeals;
