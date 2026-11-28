import { useState } from 'react';
import { clinicConfig } from '../config/clinicConfig';
import { ToothMark } from './ToothMark';

interface LogoProps {
  variant?: 'default' | 'light';
}

export function Logo({ variant = 'default' }: LogoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const isLight = variant === 'light';
  const displayName = clinicConfig.brandName ?? clinicConfig.clinicName;
  const showImage = Boolean(clinicConfig.logoUrl) && !imageFailed;

  return (
    <a
      href="#inicio"
      className="group inline-flex min-w-0 items-center gap-3"
    >
      <span
        className={`flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[0.9rem] transition-colors sm:size-11 ${
          isLight
            ? 'bg-white/10 text-white ring-1 ring-white/15 group-hover:bg-white/15'
            : 'bg-brand-dark text-white shadow-[0_8px_20px_-10px_rgba(15,118,110,0.9)] group-hover:bg-brand-deep'
        }`}
      >
        {showImage ? (
          <img
            src={clinicConfig.logoUrl ?? ''}
            alt=""
            aria-hidden="true"
            onError={() => setImageFailed(true)}
            className="size-full object-contain p-1.5"
          />
        ) : (
          <ToothMark className="size-5 sm:size-[1.35rem]" />
        )}
      </span>
      <span className="min-w-0">
        <span
          className={`block truncate font-display text-[1.35rem] leading-none tracking-[-0.01em] sm:text-[1.5rem] ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          {displayName}
        </span>
        <span
          className={`mt-1 block truncate text-[8px] font-bold uppercase leading-none tracking-[0.22em] sm:text-[9px] ${
            isLight ? 'text-white/60' : 'text-muted'
          }`}
        >
          {clinicConfig.zone}
        </span>
      </span>
    </a>
  );
}
