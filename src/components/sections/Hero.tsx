'use client';

import { motion } from 'framer-motion';
import { getGenericWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const stats = [
  {
    text: 'Below-Market Prices',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    text: 'Full Insurance Included',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    text: 'Free Delivery in Dubai',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    text: '24/7 WhatsApp Support',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Layered background effects */}
      <div className="absolute inset-0">
        {/* Primary radial glow */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gold/[0.04] rounded-full blur-[150px]" />
        {/* Secondary ambient glow */}
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gold/[0.02] rounded-full blur-[120px]" />
        {/* Fine grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#08080A_75%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center pt-24 pb-16 sm:pb-20"
      >
        {/* Tagline */}
        <motion.div variants={fadeUp} className="mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-2 text-gold/70 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.3em] uppercase border border-gold/15 px-4 sm:px-5 py-2 rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
            Luxury You Can Afford
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          className="font-heading font-bold text-text-primary leading-[1.05] mb-5 sm:mb-7"
          style={{ fontSize: 'clamp(2.25rem, 7vw, 6rem)' }}
        >
          Drive Dubai.
          <br className="sm:hidden" />{' '}
          <span className="gold-shimmer italic">Pay Less.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="text-text-secondary text-[15px] sm:text-base md:text-lg max-w-lg mx-auto mb-8 sm:mb-12 leading-relaxed font-light"
        >
          Premium car rentals at genuinely below-market rates.
          <br className="hidden sm:block" />
          No hidden fees. No games.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-12 sm:mb-20 px-2 sm:px-0"
        >
          <a
            href="#fleet"
            className="group inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-light text-background font-semibold px-8 py-3.5 rounded-xl text-[15px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,168,76,0.25)] w-full sm:w-auto"
          >
            Browse Our Fleet
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <WhatsAppButton href={getGenericWhatsAppUrl()} className="w-full sm:w-auto">
            WhatsApp Us Directly
          </WhatsAppButton>
        </motion.div>

        {/* Trust Stats — refined horizontal strip */}
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-x-1 gap-y-1 sm:gap-y-2"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.text}
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 sm:py-2.5 justify-center sm:justify-start"
            >
              <span className="text-gold/60 flex-shrink-0">{stat.icon}</span>
              <span className="text-text-secondary/70 text-[11px] sm:text-[13px] whitespace-nowrap">
                {stat.text}
              </span>
              {i < stats.length - 1 && (
                <span className="hidden sm:block ml-3 w-px h-3.5 bg-white/[0.08]" />
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg className="w-5 h-5 text-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
