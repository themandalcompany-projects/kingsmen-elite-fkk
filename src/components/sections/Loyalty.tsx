import ScrollReveal from '../ScrollReveal';

const WHATSAPP_NUMBER = '91XXXXXXXXXX';

const benefits = [
  { title: '10 Visits', desc: '1 Free Haircut' },
  { title: 'Monthly Member', desc: '10% Off Every Visit' },
  { title: 'Refer a Friend', desc: '₹50 Off Next Cut' },
];

const referralSteps = [
  { num: 1, title: 'Share', desc: 'Send your friend our WhatsApp number or website link' },
  { num: 2, title: 'They Visit', desc: 'Your friend books and visits New Sona Kingsmen' },
  { num: 3, title: 'You Earn', desc: 'Get ₹50 off your next haircut — automatically' },
];

const STAMPS_FILLED = 3;
const TOTAL_STAMPS = 10;

const Loyalty = () => (
  <section id="loyalty" className="py-24 md:py-32 bg-background noise-overlay">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— MEMBER LOYALTY —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          Every Visit Brings You <em className="gold-text not-italic">Closer to Free</em>
        </h2>
      </ScrollReveal>

      {/* Punch Card */}
      <ScrollReveal>
        <div className="max-w-2xl mx-auto mb-16">
          <div className="bg-card gold-border p-8 md:p-10 wood-texture-bg relative overflow-hidden">
            <h3 className="font-cinzel gold-text text-center text-lg mb-8 tracking-wider">NEW SONA KINGSMEN LOYALTY CARD</h3>

            {/* Stamps row */}
            <div className="flex justify-center gap-3 flex-wrap mb-6">
              {[...Array(TOTAL_STAMPS)].map((_, i) => (
                <div
                  key={i}
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    i < STAMPS_FILLED
                      ? 'bg-primary/20 border border-primary'
                      : 'border border-dashed border-primary/40'
                  }`}
                  style={
                    i < STAMPS_FILLED
                      ? { animation: `stampIn 0.3s ease ${i * 0.2}s both` }
                      : undefined
                  }
                >
                  {i < STAMPS_FILLED && (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-primary">
                      <path d="M12 2l1.09 3.36h3.53l-2.86 2.08 1.09 3.36L12 8.72l-2.85 2.08 1.09-3.36-2.86-2.08h3.53z" />
                    </svg>
                  )}
                </div>
              ))}
            </div>

            <p className="text-center text-foreground/60 text-sm font-jost">
              <span className="gold-text font-bold">{STAMPS_FILLED} / {TOTAL_STAMPS}</span> visits stamped · {TOTAL_STAMPS - STAMPS_FILLED} more to your <span className="gold-text">FREE</span> haircut
            </p>

            <style>{`@keyframes stampIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
          </div>
        </div>
      </ScrollReveal>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {benefits.map((b, i) => (
          <ScrollReveal key={b.title} delay={i * 0.1}>
            <div className="bg-card gold-border p-6 text-center">
              <p className="font-cinzel gold-text text-xl mb-2">{b.title}</p>
              <p className="font-jost text-foreground/70 text-sm">{b.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Join CTA */}
      <ScrollReveal className="text-center mb-24">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi New Sona Kingsmen! I want to join the loyalty program.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bebas tracking-[0.2em] text-lg hover:brightness-110 transition-all"
        >
          Join the Loyalty Program →
        </a>
      </ScrollReveal>

      {/* Referral Section */}
      <ScrollReveal className="text-center mb-12">
        <h3 className="font-playfair text-2xl md:text-3xl cream-text">
          Refer a King, <em className="gold-text not-italic">Earn Like One</em>
        </h3>
      </ScrollReveal>

      <ScrollReveal>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-12">
          {referralSteps.map((step, i) => (
            <div key={step.num} className="flex items-center gap-4">
              <div className="flex flex-col items-center text-center max-w-[200px]">
                <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mb-3">
                  <span className="font-cinzel gold-text text-lg">{step.num}</span>
                </div>
                <p className="font-bebas tracking-[0.15em] cream-text text-lg mb-1">{step.title}</p>
                <p className="font-jost text-foreground/60 text-xs leading-relaxed">{step.desc}</p>
              </div>
              {i < referralSteps.length - 1 && (
                <span className="gold-text text-2xl hidden md:block mx-4">→</span>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal className="text-center">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi New Sona Kingsmen! I'm referring a friend to your salon. Please give me my ₹50 referral reward.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary font-bebas tracking-[0.15em] text-lg hover:bg-primary/10 transition-all"
        >
          Refer Now on WhatsApp →
        </a>
      </ScrollReveal>
    </div>
  </section>
);

export default Loyalty;
