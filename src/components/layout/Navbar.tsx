'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getGenericWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppButton';

const navLinks = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/70 backdrop-blur-2xl border-b border-white/[0.04] shadow-[0_1px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-5 md:px-8">
        <div className="flex items-center justify-between h-[64px] sm:h-[72px]">
          {/* Logo */}
          <a href="#" className="flex items-baseline gap-px group relative">
            <span className="font-heading text-[15px] sm:text-lg font-bold text-text-primary tracking-[0.04em] group-hover:text-gold transition-colors duration-300">
              DRIVEFORLESS
            </span>
            <span className="font-heading text-[15px] sm:text-lg font-light text-gold tracking-[0.04em]">
              DUBAI
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-text-secondary hover:text-text-primary transition-colors duration-300 text-[13px] tracking-[0.08em] uppercase after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href={getGenericWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold/90 hover:bg-gold text-background font-semibold px-5 py-2 rounded-lg text-[13px] tracking-wide transition-all duration-300 hover:shadow-[0_4px_20px_rgba(201,168,76,0.3)]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              Get a Quote
            </a>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={getGenericWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-gold/90 text-background font-semibold px-3 py-1.5 rounded-lg text-[11px] tracking-wide"
            >
              <WhatsAppIcon className="w-3 h-3" />
              Quote
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-text-primary p-2 -mr-2 relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-px bg-current transition-all duration-300 absolute ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 absolute ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 absolute ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 top-[64px] sm:top-[72px] bg-background/98 backdrop-blur-2xl"
          >
            <div className="flex flex-col items-center justify-center gap-10 h-full -mt-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="text-text-primary hover:text-gold text-3xl font-heading font-light tracking-wide transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
