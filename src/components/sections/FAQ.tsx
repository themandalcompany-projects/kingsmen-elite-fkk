import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import ScrollReveal from '../ScrollReveal';
import { useLanguage } from '../../i18n/LanguageContext';

const faqs = [
  {
    q: 'Do I need to pay to book an appointment?',
    a: 'No. Booking is always free. You only pay for the service at the salon.',
  },
  {
    q: 'Where is New Sona Kingsmen located?',
    a: 'We are at NTPC More, Nabarun, near Union Bank, Farakka, Murshidabad — 742236, West Bengal, India.',
  },
  {
    q: 'What are your opening hours?',
    a: 'Monday to Saturday: 9:00 AM – 9:00 PM. Sunday: 10:00 AM – 7:00 PM.',
  },
  {
    q: 'Do you accept walk-ins?',
    a: 'Yes, walk-ins are welcome. However, weekend slots fill up 2–3 days in advance, so we recommend booking ahead via WhatsApp.',
  },
  {
    q: 'How long does a typical service take?',
    a: "A Signature Haircut takes about 30–40 minutes. The King's Package (haircut, shave, facial, massage) takes about 90 minutes.",
  },
  {
    q: 'Do you offer beard styling for all face shapes?',
    a: 'Yes — our barbers are trained in designer beard sculpting and will recommend a shape tailored to your face.',
  },
];

const FAQ = () => {
  const { t } = useLanguage();
  return (
    <section id="faq" className="py-24 md:py-32 bg-background noise-overlay">
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <p className="section-label mb-4">{t('faq.label')}</p>
          <h2 className="font-playfair text-3xl md:text-5xl cream-text">
            {t('faq.title')} <em className="gold-text not-italic">Questions</em>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card gold-border px-5 border-b-0"
              >
                <AccordionTrigger className="font-playfair text-left cream-text hover:no-underline hover:text-primary text-base md:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQ;