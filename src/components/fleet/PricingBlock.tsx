import { formatPrice } from '@/lib/utils';

interface Props {
  ourPrice: number;
  marketAverage: number;
  savings: number;
}

export default function PricingBlock({ ourPrice, marketAverage, savings }: Props) {
  return (
    <div className="space-y-2">
      {/* Market average (crossed out) */}
      <div className="flex items-center gap-2">
        <span className="text-text-secondary/60 text-[12px] uppercase tracking-wider">Market Avg</span>
        <span className="text-text-secondary/50 text-[13px] line-through">
          AED {formatPrice(marketAverage)}
        </span>
      </div>

      {/* Our price */}
      <div className="flex items-baseline gap-1">
        <span className="text-gold/60 text-[13px] font-mono">AED</span>
        <span className="font-mono text-gold text-[28px] font-bold leading-none tracking-tight">
          {formatPrice(ourPrice)}
        </span>
        <span className="text-gold/50 text-[13px] font-mono">/day</span>
      </div>

      {/* Savings pill */}
      <div className="inline-flex items-center gap-1.5 bg-savings/10 text-savings px-2.5 py-1 rounded-full">
        <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
        </svg>
        <span className="text-[12px] font-semibold tracking-wide">
          Save AED {formatPrice(savings)}/day
        </span>
      </div>
    </div>
  );
}
