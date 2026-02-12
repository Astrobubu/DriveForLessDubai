'use client';

import Image from 'next/image';
import { Car } from '@/types/fleet';
import { getCarWhatsAppUrl } from '@/lib/whatsapp';
import CarBadge from './CarBadge';
import PricingBlock from './PricingBlock';
import { WhatsAppIcon } from '@/components/ui/WhatsAppButton';

interface Props {
  car: Car;
}

export default function CarCard({ car }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-surface border border-border hover:border-gold/15 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(201,168,76,0.06)] flex flex-col">
      {/* Image area */}
      <div className="relative aspect-[16/11] overflow-hidden bg-background">
        <CarBadge badge={car.badge} />
        <Image
          src={car.image}
          alt={`${car.name} ${car.year} rental Dubai — AED ${car.pricing.ourPrice.toLocaleString()}/day`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Layered gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />

        {/* Car name overlay on image */}
        <div className="absolute bottom-3 left-4 sm:left-5 z-[2]">
          <h3 className="font-heading text-[18px] sm:text-[22px] font-bold text-text-primary leading-tight">
            {car.name}
          </h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-text-secondary text-[12px] sm:text-[13px]">{car.year}</span>
            <span className="w-1 h-1 rounded-full bg-gold/40" />
            <span className="text-gold/70 text-[12px] sm:text-[13px]">{car.description}</span>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="p-4 sm:p-5 pt-3 sm:pt-4 flex flex-col flex-1">
        {/* Pricing */}
        <div className="mb-4 mt-auto">
          <PricingBlock
            ourPrice={car.pricing.ourPrice}
            marketAverage={car.pricing.marketAverage}
            savings={car.pricing.savings}
          />
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-4" />

        {/* WhatsApp CTA */}
        <a
          href={getCarWhatsAppUrl(car)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-whatsapp/90 hover:bg-whatsapp text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-[0_8px_25px_rgba(37,211,102,0.2)] min-h-[44px] text-[14px] tracking-wide"
        >
          <WhatsAppIcon className="w-4.5 h-4.5" />
          Book on WhatsApp
        </a>
      </div>
    </div>
  );
}
