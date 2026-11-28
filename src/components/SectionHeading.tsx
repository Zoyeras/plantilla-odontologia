interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  inverse?: boolean;
  compact?: boolean;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  inverse = false,
  compact = false,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto text-center' : ''} ${className}`}
    >
      <div
        className={`flex items-center gap-2.5 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span
          className={`h-px w-7 ${
            inverse ? 'bg-accent/60' : 'bg-brand/50'
          }`}
          aria-hidden="true"
        />
        <span
          className={`text-[10px] font-bold uppercase tracking-[0.2em] sm:text-[11px] ${
            inverse ? 'text-accent' : 'text-brand-dark'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className={`mt-4 font-display leading-[1.04] tracking-[-0.02em] ${
          compact
            ? 'text-[2.1rem] sm:text-[2.65rem]'
            : 'text-[2.35rem] sm:text-5xl'
        } ${inverse ? 'text-white' : 'text-ink'} ${
          isCentered ? 'mx-auto max-w-3xl' : 'max-w-2xl'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 max-w-xl text-[15px] leading-7 ${
            isCentered ? 'mx-auto' : ''
          } ${inverse ? 'text-white/60' : 'text-body'}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
