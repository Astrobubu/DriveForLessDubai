interface Props {
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ tag, title, subtitle }: Props) {
  return (
    <div className="text-center mb-14 md:mb-20">
      {/* Gold tag with decorative lines */}
      <div className="flex items-center justify-center gap-4 mb-5">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-gold/40" />
        <span className="text-gold text-[11px] font-mono tracking-[0.3em] uppercase">
          {tag}
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-gold/40" />
      </div>

      <h2 className="font-heading text-3xl md:text-[2.75rem] lg:text-5xl font-bold text-text-primary mb-5 leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="text-text-secondary max-w-xl mx-auto text-[15px] md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
