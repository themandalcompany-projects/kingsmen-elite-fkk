import { useLanguage, Lang } from '../i18n/LanguageContext';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हि' },
  { code: 'bn', label: 'বাং' },
];

const LanguageToggle = ({ className = '' }: { className?: string }) => {
  const { lang, setLang } = useLanguage();
  return (
    <div className={`inline-flex items-center gap-1 border border-primary/30 rounded-sm px-1 py-0.5 ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-label={`Switch to ${l.label}`}
          className={`font-bebas tracking-widest text-xs px-2 py-0.5 transition-colors ${
            lang === l.code ? 'bg-primary text-primary-foreground' : 'text-foreground/60 hover:text-primary'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;