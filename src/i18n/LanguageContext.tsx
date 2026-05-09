import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'en' | 'hi' | 'bn';

type Dict = Record<string, string>;

const dictionaries: Record<Lang, Dict> = {
  en: {
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.services': 'Services',
    'nav.book': 'Book Now',
    'nav.loyalty': 'Loyalty',
    'nav.contact': 'Contact',
    'hero.tagline': '"Walk In. Walk Out Looking Like The Best Version of Yourself."',
    'hero.subtitle': "Farakka's most premium men's salon — precision cuts, royal shaves, expert beard sculpting.",
    'hero.cta.book': "Book My Chair — It's Free",
    'hero.cta.see': 'See What We Do',
    'hero.note': 'Booking is free. Pay only at the salon.',
    'faq.title': 'Frequently Asked',
    'faq.label': '— QUESTIONS —',
  },
  hi: {
    'nav.about': 'हमारे बारे में',
    'nav.gallery': 'गैलरी',
    'nav.services': 'सेवाएँ',
    'nav.book': 'बुक करें',
    'nav.loyalty': 'लॉयल्टी',
    'nav.contact': 'संपर्क',
    'hero.tagline': '"अंदर आइए. खुद के सबसे बेहतरीन रूप में बाहर जाइए."',
    'hero.subtitle': 'फरक्का का सबसे प्रीमियम पुरुष सैलून — सटीक कट, शाही शेव, और एक्सपर्ट बियर्ड स्टाइलिंग।',
    'hero.cta.book': 'मेरी कुर्सी बुक करें — मुफ़्त',
    'hero.cta.see': 'हमारी सेवाएँ देखें',
    'hero.note': 'बुकिंग मुफ़्त है। भुगतान केवल सैलून पर।',
    'faq.title': 'अक्सर पूछे जाने वाले',
    'faq.label': '— सवाल —',
  },
  bn: {
    'nav.about': 'আমাদের সম্পর্কে',
    'nav.gallery': 'গ্যালারি',
    'nav.services': 'পরিষেবা',
    'nav.book': 'বুক করুন',
    'nav.loyalty': 'লয়্যালটি',
    'nav.contact': 'যোগাযোগ',
    'hero.tagline': '"ভিতরে আসুন. নিজের সেরা রূপে বেরিয়ে যান."',
    'hero.subtitle': 'ফরাক্কার সবচেয়ে প্রিমিয়াম পুরুষ সেলুন — নিখুঁত কাট, রাজকীয় শেভ, এক্সপার্ট দাড়ি স্টাইলিং।',
    'hero.cta.book': 'আমার চেয়ার বুক করুন — ফ্রি',
    'hero.cta.see': 'আমাদের পরিষেবা দেখুন',
    'hero.note': 'বুকিং ফ্রি। শুধুমাত্র সেলুনে পেমেন্ট করুন।',
    'faq.title': 'সাধারণ প্রশ্ন',
    'faq.label': '— প্রশ্ন —',
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('lang') : null;
    return (stored as Lang) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (key: string) => dictionaries[lang][key] ?? dictionaries.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};