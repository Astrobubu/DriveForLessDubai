import { CarBadge as BadgeType } from '@/types/fleet';
import { cn } from '@/lib/utils';

interface Props {
  badge: BadgeType;
}

export default function CarBadge({ badge }: Props) {
  if (!badge) return null;

  return (
    <span
      className={cn(
        'absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-md text-[10px] font-bold tracking-[0.1em] uppercase backdrop-blur-md',
        badge === 'Most Popular' && 'bg-gold/90 text-background',
        badge === 'Best Value' && 'bg-savings/90 text-background',
        badge === 'Head Turner' && 'bg-badge-red/90 text-white'
      )}
    >
      {badge}
    </span>
  );
}
