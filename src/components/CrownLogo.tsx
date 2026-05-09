const CrownLogo = ({ className = 'w-16 h-16' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Crown */}
    <path d="M30 38 L34 18 L42 30 L50 10 L58 30 L66 18 L70 38Z" fill="hsl(42,52%,54%)" />
    <rect x="30" y="36" width="40" height="5" rx="1" fill="hsl(42,52%,54%)" />
    {/* Crown gems */}
    <circle cx="50" cy="17" r="2.5" fill="hsl(40,64%,69%)" />
    <circle cx="38" cy="27" r="1.8" fill="hsl(40,64%,69%)" />
    <circle cx="62" cy="27" r="1.8" fill="hsl(40,64%,69%)" />
    {/* Circle border */}
    <circle cx="50" cy="65" r="22" stroke="hsl(42,52%,54%)" strokeWidth="2" fill="none" />
    <circle cx="50" cy="65" r="19" stroke="hsl(42,52%,54%)" strokeWidth="0.8" fill="none" />
    {/* S letter */}
    <text x="50" y="73" textAnchor="middle" fontFamily="'Cinzel Decorative', serif" fontSize="28" fontWeight="900" fill="hsl(42,52%,54%)">S</text>
    {/* Laurel left */}
    <path d="M24 88 Q20 78 26 68" stroke="hsl(42,52%,54%)" strokeWidth="1.5" fill="none" />
    <path d="M22 84 Q17 77 23 70" stroke="hsl(42,52%,54%)" strokeWidth="1" fill="none" />
    <path d="M20 80 Q16 74 21 68" stroke="hsl(42,52%,54%)" strokeWidth="0.8" fill="none" />
    <path d="M26 86 Q22 80 26 74" stroke="hsl(42,52%,54%)" strokeWidth="0.8" fill="none" />
    {/* Laurel right */}
    <path d="M76 88 Q80 78 74 68" stroke="hsl(42,52%,54%)" strokeWidth="1.5" fill="none" />
    <path d="M78 84 Q83 77 77 70" stroke="hsl(42,52%,54%)" strokeWidth="1" fill="none" />
    <path d="M80 80 Q84 74 79 68" stroke="hsl(42,52%,54%)" strokeWidth="0.8" fill="none" />
    <path d="M74 86 Q78 80 74 74" stroke="hsl(42,52%,54%)" strokeWidth="0.8" fill="none" />
  </svg>
);

export default CrownLogo;
