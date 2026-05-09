import ScrollReveal from '../ScrollReveal';

const Location = () => (
  <section id="location" className="py-24 md:py-32 bg-background noise-overlay">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— FIND US —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          Visit the <em className="gold-text not-italic">Kingdom</em>
        </h2>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <ScrollReveal>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-xl">📍</span>
              <div>
                <p className="font-bebas tracking-[0.1em] cream-text text-lg mb-1">ADDRESS</p>
                <p className="text-foreground/60 leading-relaxed">
                  NTPC More, Nabarun, Near Union Bank,<br/>
                  Farakka, Murshidabad — 742236,<br/>
                  West Bengal, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl">🕐</span>
              <div>
                <p className="font-bebas tracking-[0.1em] cream-text text-lg mb-1">HOURS</p>
                <p className="text-foreground/60">Mon – Sat: 9:00 AM – 9:00 PM</p>
                <p className="text-foreground/60">Sunday: 10:00 AM – 7:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl">📞</span>
              <div>
                <p className="font-bebas tracking-[0.1em] cream-text text-lg mb-1">PHONE</p>
                <p className="text-foreground/60">Contact number coming soon</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xl">🏦</span>
              <div>
                <p className="font-bebas tracking-[0.1em] cream-text text-lg mb-1">LANDMARK</p>
                <p className="text-foreground/60">Near Union Bank, Farakka</p>
              </div>
            </div>

            <a href="https://www.google.com/maps/search/New+Sona+Kingsmen+Farakka+Murshidabad" target="_blank" rel="noopener noreferrer"
              className="inline-block mt-4 px-6 py-3 border border-primary text-primary font-bebas tracking-[0.2em] hover:bg-primary/10 transition-all">
              Get Directions →
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="aspect-[4/3] overflow-hidden gold-border">
            <iframe
              title="New Sona Kingsmen Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14427.04!2d87.89!3d24.81!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f97e0!2sFarakka!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="100%"
              style={{ border: 0, filter: 'grayscale(0.6) sepia(0.3) brightness(0.8)' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default Location;
