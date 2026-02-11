'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getGenericWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/WhatsAppButton';

export default function ScrollToast() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('dfl-toast-shown')) return;

    const showTimer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem('dfl-toast-shown', 'true');

      // Auto-dismiss after 8 seconds
      setTimeout(() => setShow(false), 8000);
    }, 50000); // Show after ~50 seconds

    return () => clearTimeout(showTimer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40, x: 0 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed z-[55] bottom-20 right-4 md:bottom-6 md:right-6 max-w-sm"
        >
          <div className="bg-surface border border-white/10 rounded-xl p-4 shadow-2xl flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-whatsapp/10 rounded-full flex items-center justify-center">
              <WhatsAppIcon className="w-5 h-5 text-whatsapp" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-text-primary text-sm font-medium mb-1">
                Have questions?
              </p>
              <p className="text-text-secondary text-xs leading-relaxed mb-2">
                We usually reply within 5 minutes on WhatsApp
              </p>
              <a
                href={getGenericWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-whatsapp hover:text-whatsapp-hover text-xs font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                Message us now
              </a>
            </div>

            <button
              onClick={() => setShow(false)}
              className="flex-shrink-0 text-text-secondary hover:text-text-primary transition-colors p-1"
              aria-label="Dismiss"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
