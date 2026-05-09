import CrownLogo from './CrownLogo';

type BrandLockupSize = 'sm' | 'md' | 'lg';

interface BrandLockupProps {
  size?: BrandLockupSize;
  showIcon?: boolean;
  className?: string;
}

const sizeMap = {
  sm: {
    icon: 'w-7 h-7',
    newSona: 'text-[7px] tracking-[0.25em]',
    kingsmen: 'text-[14px] tracking-[0.15em]',
    barberShop: 'text-[5px] tracking-[0.35em]',
    gap: 'gap-0',
  },
  md: {
    icon: 'w-10 h-10',
    newSona: 'text-[10px] tracking-[0.3em]',
    kingsmen: 'text-lg tracking-[0.15em]',
    barberShop: 'text-[7px] tracking-[0.4em]',
    gap: 'gap-0.5',
  },
  lg: {
    icon: 'w-20 h-20',
    newSona: 'text-sm md:text-base tracking-[0.35em]',
    kingsmen: 'text-5xl md:text-7xl lg:text-8xl tracking-[0.15em]',
    barberShop: 'text-xs md:text-sm tracking-[0.5em]',
    gap: 'gap-1',
  },
};

const BrandLockup = ({ size = 'md', showIcon = true, className = '' }: BrandLockupProps) => {
  const s = sizeMap[size];

  return (
    <div className={`flex flex-col items-center ${s.gap} ${className}`}>
      {showIcon && <CrownLogo className={`${s.icon} ${size === 'lg' ? 'mb-4' : 'mb-1'}`} />}
      <span className={`font-playfair font-normal cream-text ${s.newSona}`}>NEW SONA</span>
      <span className={`font-cinzel font-bold cream-text ${s.kingsmen} leading-none`}>KINGSMEN</span>
      <span className={`font-jost font-light text-foreground/50 ${s.barberShop}`}>THE BARBER SHOP</span>
    </div>
  );
};

export default BrandLockup;
