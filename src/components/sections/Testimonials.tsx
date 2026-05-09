import ScrollReveal from '../ScrollReveal';

const WHATSAPP_NUMBER = '91XXXXXXXXXX';

const reviews = [
  {
    text: "The ambience is unreal — dark wood, gold accents, leather chairs. It feels like stepping into a luxury lounge. And the haircut? Absolutely precision work. Best barbershop in Farakka, hands down.",
    name: "Rahul Sharma",
    source: "Google",
    initial: "R",
  },
  {
    text: "I tried the King's Package and it was worth every rupee. The hot towel shave was incredibly relaxing, and the facial left my skin feeling amazing. The barbers really know their craft here.",
    name: "Arjun Das",
    source: "Google",
    initial: "A",
  },
  {
    text: "From the wolf sculpture on the wall to the premium barber chairs, this place screams class. My beard has never looked this sharp. The team is friendly, skilled, and truly professional.",
    name: "Mohammed Iqbal",
    source: "JustDial",
    initial: "M",
  },
];

const ratingBreakdown = [
  { stars: 5, pct: 90 },
  { stars: 4, pct: 70 },
  { stars: 3, pct: 10 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

const Testimonials = () => (
  <section className="py-24 md:py-32 bg-secondary noise-overlay">
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <ScrollReveal className="text-center mb-16">
        <p className="section-label mb-4">— TESTIMONIALS —</p>
        <h2 className="font-playfair text-3xl md:text-5xl cream-text">
          What Our <em className="gold-text not-italic">Kings</em> Say
        </h2>
      </ScrollReveal>

      {/* Google Rating Summary */}
      <ScrollReveal>
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12 bg-card gold-border p-6 md:p-8">
          {/* Left: Score */}
          <div className="flex flex-col items-center shrink-0">
            <span className="font-cinzel gold-text text-[52px] leading-none font-bold">4.8</span>
            <div className="flex text-primary text-lg mt-2 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" className="w-5 h-5 fill-primary">
                  <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78z" />
                </svg>
              ))}
            </div>
            <p className="text-foreground/40 text-xs font-jost mt-1">Based on 50+ Google reviews</p>
          </div>

          {/* Right: Breakdown bars */}
          <div className="flex-1 w-full space-y-1.5">
            {ratingBreakdown.map((r) => (
              <div key={r.stars} className="flex items-center gap-2">
                <span className="font-bebas tracking-wider text-foreground/60 text-sm w-6 text-right">{r.stars}★</span>
                <div className="flex-1 h-2.5 bg-background/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div className="flex flex-col items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 px-3 py-1.5 border border-primary/40 rounded-sm">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-primary"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span className="font-bebas tracking-wider gold-text text-sm">Google Verified</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 border rounded-sm" style={{ borderColor: '#FF6600' }}>
              <span className="gold-text text-sm">✓</span>
              <span className="font-bebas tracking-wider gold-text text-sm">Listed on JustDial</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {reviews.map((r, i) => (
          <ScrollReveal key={r.name} delay={i * 0.15}>
            <div className="bg-card gold-border p-6 md:p-8 h-full flex flex-col">
              <span className="font-playfair text-5xl gold-text leading-none mb-4">"</span>
              <p className="font-playfair italic text-foreground/80 text-sm leading-relaxed flex-1 mb-6">{r.text}</p>
              <div className="flex text-primary text-sm mb-4">
                {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 gold-border flex items-center justify-center">
                  <span className="font-cinzel gold-text text-sm">{r.initial}</span>
                </div>
                <div>
                  <p className="font-bebas tracking-[0.1em] cream-text">{r.name}</p>
                  <p className="text-foreground/40 text-xs">{r.source}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Bottom CTA */}
      <ScrollReveal className="text-center">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://www.google.com/search?q=New+Sona+Kingsmen+Farakka+Murshidabad+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary font-bebas tracking-[0.15em] text-lg hover:bg-primary/10 transition-all"
          >
            Read All Reviews on Google →
          </a>
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJ_____NEW_SONA_KINGSMEN_PLACE_ID"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bebas tracking-[0.15em] text-lg hover:brightness-110 transition-all"
          >
            ★ Leave a Google Review
          </a>
        </div>
        <p className="text-foreground/40 text-xs mt-4 font-playfair italic">
          Loved your visit? Share your experience and help other men find us.
        </p>
      </ScrollReveal>
    </div>
  </section>
);

export default Testimonials;
