'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';

/* =============================================
 * PLACEHOLDER TESTIMONIALS
 * Ahmad: Replace with real customer reviews before going live.
 * ============================================= */
const testimonials = [
  {
    quote: 'Rented the G63 for a weekend — incredible car and the price was unbeatable. Will definitely be back.',
    name: 'Mohammed K.',
    car: 'Mercedes G63',
    stars: 5,
  },
  {
    quote: 'Best rental experience in Dubai. Car was delivered to my hotel on time, spotless, and the whole process was done over WhatsApp in minutes.',
    name: 'Sarah L.',
    car: 'BMW X5',
    stars: 5,
  },
  {
    quote: 'I compared prices with 5 other companies before booking. DriveForLess was genuinely the cheapest for the Urus. No catch.',
    name: 'James R.',
    car: 'Lamborghini Urus',
    stars: 5,
  },
  {
    quote: 'Needed a last-minute Escalade for a family trip. They had it ready in 2 hours. Incredible service.',
    name: 'Fatima A.',
    car: 'Cadillac Escalade',
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-gold" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/20 to-transparent" />
      <div className="absolute top-0 inset-x-0 h-px section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-5 md:px-8">
        <SectionHeader tag="TESTIMONIALS" title="What Our Clients Say" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08} direction={i % 2 === 0 ? 'left' : 'right'}>
              <article className="p-5 sm:p-6 md:p-7 rounded-xl bg-surface/80 border border-border h-full flex flex-col relative overflow-hidden">
                {/* Subtle gold accent */}
                <div className="absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-gold/30 to-transparent" />

                {/* Stars at top */}
                <Stars count={t.stars} />

                <p className="text-text-primary text-[13px] sm:text-[14px] md:text-[15px] leading-relaxed my-3 sm:my-5 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="w-9 h-9 rounded-full bg-gold-muted flex items-center justify-center">
                    <span className="text-gold text-[13px] font-bold">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-text-primary font-semibold text-[13px]">{t.name}</p>
                    <p className="text-text-secondary text-[11px]">Rented: {t.car}</p>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
