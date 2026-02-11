'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { getGenericWhatsAppUrl } from '@/lib/whatsapp';

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only on desktop (no touch devices)
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('dfl-exit-intent')) return;

    const handler = (e: MouseEvent) => {
      if (e.clientY <= 5) {
        setShow(true);
        sessionStorage.setItem('dfl-exit-intent', 'true');
        document.removeEventListener('mouseout', handler);
      }
    };

    // Delay adding the listener so it doesn't fire immediately
    const timer = setTimeout(() => {
      document.addEventListener('mouseout', handler);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseout', handler);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-surface border border-gold/20 rounded-2xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gold accent line */}
            <div className="w-12 h-1 bg-gold rounded-full mx-auto mb-6" />

            <h3 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-3">
              Not sure which car is right for you?
            </h3>

            <p className="text-text-secondary text-sm md:text-base mb-8 leading-relaxed">
              Tell us your budget and dates — we&apos;ll recommend the perfect
              ride. No pressure, no obligation.
            </p>

            <WhatsAppButton
              href={getGenericWhatsAppUrl()}
              variant="large"
              fullWidth
            >
              Let Us Help You Choose
            </WhatsAppButton>

            <button
              onClick={() => setShow(false)}
              className="mt-4 text-text-secondary text-sm hover:text-text-primary transition-colors"
            >
              No thanks, I&apos;m just browsing
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
