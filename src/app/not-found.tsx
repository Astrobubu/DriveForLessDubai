import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <span className="text-gold text-sm font-mono tracking-[0.2em] uppercase mb-4">
        404
      </span>
      <h1 className="font-heading text-4xl md:text-6xl font-bold text-text-primary mb-4">
        Wrong Turn
      </h1>
      <p className="text-text-secondary text-lg mb-8 max-w-md">
        This page doesn&apos;t exist. Let&apos;s get you back to the fleet.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-background font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        Back to Home
      </Link>
    </div>
  );
}
