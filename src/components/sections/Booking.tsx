import { useState, useRef } from 'react';
import ScrollReveal from '../ScrollReveal';

const WHATSAPP_NUMBER = '91XXXXXXXXXX';
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];
const serviceOptions = ['Signature Haircut', 'Royal Hot Shave', 'Beard Sculpt & Shape', 'Head Massage & Spa', 'Premium Facial', "The King's Package"];

const Booking = () => {
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const phone = data.get('phone') as string;
    const date = data.get('date') as string;
    const time = data.get('time') as string;
    const service = data.get('service') as string;

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }
    setPhoneError('');
    setSubmitted(true);

    const msg = `Hi New Sona Kingsmen! I just booked an appointment. Name: ${name} | Date: ${date} | Time: ${time} | Service: ${service}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="booking" className="py-24 md:py-32 bg-wood-dark wood-texture-bg noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Info panel */}
          <ScrollReveal>
            <div>
              <p className="section-label mb-4">— APPOINTMENTS —</p>
              <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl cream-text mb-6">
                Reserve Your <em className="gold-text not-italic">Royal Chair</em>
              </h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Our chairs fill up fast — especially on weekends. Reserve your slot now and arrive
                to a chair ready just for you.
              </p>
              <p className="text-amber-500 text-sm mb-8">
                ⚡ Weekend slots fill up 2–3 days in advance
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <span className="gold-text text-lg">🕐</span>
                  <div>
                    <p className="cream-text font-medium">Monday – Saturday</p>
                    <p className="text-foreground/60">9:00 AM – 9:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="gold-text text-lg">🕐</span>
                  <div>
                    <p className="cream-text font-medium">Sunday</p>
                    <p className="text-foreground/60">10:00 AM – 7:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="gold-text text-lg">📍</span>
                  <p className="text-foreground/60">NTPC More, Nabarun, Near Union Bank,<br/>Farakka, Murshidabad — 742236</p>
                </div>
              </div>

              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-primary-foreground font-bebas tracking-[0.15em] text-lg hover:brightness-110 transition-all rounded-sm">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.613.613l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.591-.838-6.313-2.236l-.44-.363-3.096 1.038 1.038-3.096-.363-.44A9.962 9.962 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                Quick Book via WhatsApp
              </a>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={0.2}>
            <div className="bg-card gold-border p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4 gold-text">✓</div>
                  <h3 className="font-cinzel text-xl gold-text mb-2">Appointment Confirmed!</h3>
                  <p className="text-foreground/60 mb-3">You've been redirected to WhatsApp to confirm with us instantly.</p>
                  <p className="font-playfair italic text-primary/70 text-xs">✓ A reminder will be sent to your WhatsApp 1 hour before your visit.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-cinzel text-xl gold-text mb-6">Book Your Appointment</h3>

                  <input type="text" name="name" placeholder="Full Name" required
                    className="w-full bg-background/50 gold-border px-4 py-3 cream-text placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors" />

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      required
                      onChange={() => phoneError && setPhoneError('')}
                      className={`w-full bg-background/50 gold-border px-4 py-3 cream-text placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors ${phoneError ? 'border-destructive' : ''}`}
                    />
                    {phoneError && (
                      <p className="text-destructive text-xs mt-1">{phoneError}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input type="date" name="date" required
                      className="w-full bg-background/50 gold-border px-4 py-3 cream-text focus:outline-none focus:border-primary/50 transition-colors" />
                    <select name="time" required className="w-full bg-background/50 gold-border px-4 py-3 cream-text focus:outline-none focus:border-primary/50 transition-colors">
                      <option value="">Time Slot</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  {/* Reminder notice */}
                  <div className="border-l-2 border-primary/50 pl-3 py-2">
                    <p className="font-playfair italic text-primary/60 text-xs">
                      🔔 We'll send you a WhatsApp reminder 1 hour before your appointment.
                    </p>
                  </div>

                  <select name="service" required className="w-full bg-background/50 gold-border px-4 py-3 cream-text focus:outline-none focus:border-primary/50 transition-colors">
                    <option value="">Select Service</option>
                    {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <textarea name="request" placeholder="Special Request (optional)" rows={3}
                    className="w-full bg-background/50 gold-border px-4 py-3 cream-text placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors resize-none" />

                  <button type="submit"
                    className="w-full bg-primary text-primary-foreground font-bebas tracking-[0.2em] text-lg py-3 hover:brightness-110 transition-all">
                    CONFIRM APPOINTMENT →
                  </button>

                  <p className="text-center font-playfair italic text-[11px] gold-text opacity-70">
                    After booking, you'll be redirected to WhatsApp to confirm with us instantly.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Booking;
