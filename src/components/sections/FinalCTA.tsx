'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { getGenericWhatsAppUrl } from '@/lib/whatsapp';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 md:py-40 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold/[0.03] rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold/[0.02] rounded-full blur-[100px]" />
      <div className="absolute top-0 inset-x-0 h-px section-divider" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-5 md:px-8 text-center">
        <AnimatedSection>
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-gold/40" />
            <span className="text-gold text-[11px] font-mono tracking-[0.3em] uppercase">
              GET STARTED
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          <h2 className="font-heading text-[1.7rem] sm:text-3xl md:text-5xl lg:text-[3.5rem] font-bold text-text-primary mb-4 sm:mb-6 leading-[1.1]">
            Your Next Ride Is
            <br />
            <span className="gold-shimmer italic">One Message</span> Away
          </h2>

          <p className="text-text-secondary text-[15px] sm:text-base md:text-lg max-w-md mx-auto mb-8 sm:mb-10 leading-relaxed">
            Pick your car and message us on WhatsApp.
            We&apos;ll handle the rest.
          </p>

          <WhatsAppButton href={getGenericWhatsAppUrl()} variant="large">
            Chat With Us on WhatsApp
          </WhatsAppButton>

          <div className="mt-12 space-y-1.5 text-text-secondary text-[13px]">
            <p>
              Or call us directly:{' '}
              <a href="tel:+971561495656" className="text-gold hover:text-gold-light transition-colors">
                +971 56 149 5656
              </a>
            </p>
            <p className="text-text-secondary/60">Based in Dubai — delivering across the emirate</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
