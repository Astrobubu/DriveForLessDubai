import { getGenericWhatsAppUrl } from '@/lib/whatsapp';

const footerLinks = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'About', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-surface/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-10 sm:py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-8">
          {/* Logo */}
          <div className="flex items-baseline gap-px">
            <span className="font-heading text-[15px] sm:text-base font-bold text-text-primary tracking-[0.04em]">
              DRIVEFORLESS
            </span>
            <span className="font-heading text-[15px] sm:text-base font-light text-gold tracking-[0.04em]">
              DUBAI
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5 sm:gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-secondary hover:text-gold transition-colors text-[12px] sm:text-[13px] tracking-wide"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getGenericWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-whatsapp/80 hover:text-whatsapp transition-colors text-[12px] sm:text-[13px]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="h-px bg-border my-6 sm:my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3 text-text-secondary/50 text-[10px] sm:text-[11px] tracking-wide">
          <p>&copy; {new Date().getFullYear()} Drive For Less Dubai. All rights reserved.</p>
          <p>Prices shown are daily rates. Final pricing confirmed via WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
