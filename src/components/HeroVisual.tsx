import { BadgeCheck, ScanLine, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { getInitials } from '../utils/contact';

export function HeroVisual() {
  const {
    clinicName,
    doctorName,
    doctorRole,
    stats,
    zone,
  } = clinicConfig;
  const yearsOfExperience = stats.yearsExperience ?? 0;
  const primaryStat =
    yearsOfExperience > 0
      ? { value: `${yearsOfExperience}+`, label: 'Años exp.' }
      : { value: `${stats.specialists}`, label: 'Especialistas' };

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[430px] lg:mr-0">
      <div
        aria-hidden="true"
        className="brand-halo pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink shadow-soft">
        <div
          aria-hidden="true"
          className="brand-panel-glow absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="dot-grid absolute inset-0 opacity-30"
        />

        <div className="relative p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/75 backdrop-blur-sm sm:text-[10px]">
              <ScanLine
                className="size-3.5 text-accent"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Odontología digital
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-white/65">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {zone}
            </span>
          </div>

          <div className="relative mx-auto my-6 flex aspect-square w-full max-w-[260px] items-center justify-center sm:my-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[13%] rounded-full border border-dashed border-accent/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[27%] rounded-full bg-brand/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[8%] rounded-full bg-gradient-to-br from-white/[0.07] to-transparent"
            />

            <svg
              viewBox="0 0 64 64"
              role="img"
              aria-label={`Ilustración de un diente sano de ${clinicName}`}
              className="relative h-[64%] w-auto drop-shadow-[0_28px_30px_rgba(0,0,0,0.4)]"
            >
              <defs>
                <linearGradient
                  id="hero-tooth-gradient"
                  x1="12"
                  y1="8"
                  x2="52"
                  y2="56"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="var(--color-brand-soft)" />
                </linearGradient>
              </defs>
              <path
                d="M32 15c-4.9-3.3-12.3-2.4-15.5 2.7-2.5 4.1-1.2 9.6.7 14.2 1.1 2.7 1.8 5.9 2.5 9.7.6 3.3 1.2 7.4 3.8 7.4 2.3 0 2.6-4.8 3.4-8.1.5-2.3 1.4-3.9 3.1-3.9s2.6 1.6 3.1 3.9c.8 3.3 1.1 8.1 3.4 8.1 2.6 0 3.2-4.1 3.8-7.4.7-3.8 1.4-7 2.5-9.7 1.9-4.6 3.2-10.1.7-14.2C44.3 12.6 36.9 11.7 32 15Z"
                fill="url(#hero-tooth-gradient)"
              />
              <path
                d="M20 22.5c2.4-3.9 7.2-5.2 11-2.7"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <span
              aria-hidden="true"
              className="animate-float absolute left-[8%] top-[24%] text-accent"
            >
              <Sparkles className="size-5" strokeWidth={1.5} />
            </span>
            <span
              aria-hidden="true"
              className="absolute right-[14%] top-[35%] size-2 rounded-full bg-accent/70"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-[20%] left-[19%] size-1.5 rounded-full bg-white/40"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-3 text-center backdrop-blur-sm">
              <p className="font-display text-2xl leading-none text-white">
                {primaryStat.value}
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/60 sm:text-[10px]">
                {primaryStat.label}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-3 text-center backdrop-blur-sm">
              <p className="inline-flex items-center gap-1 font-display text-2xl leading-none text-white">
                {stats.googleRating}
                <Star
                  className="size-3.5 fill-star text-star"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/60 sm:text-[10px]">
                Google
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-3 text-center backdrop-blur-sm">
              <p className="font-display text-2xl leading-none text-white">
                {stats.reviewCount}
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white/60 sm:text-[10px]">
                Reseñas
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-white ring-1 ring-white/15">
              {getInitials(doctorName)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">
                {doctorName}
              </p>
              <p className="truncate text-[10px] text-white/65">
                {doctorRole}
              </p>
            </div>
            <BadgeCheck
              className="ml-auto size-5 shrink-0 text-accent"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="animate-float-delayed absolute -right-4 top-24 hidden items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-card sm:flex">
        <ShieldCheck
          className="size-4 text-brand-dark"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <span className="text-[11px] font-semibold text-ink">
          Diagnóstico transparente
        </span>
      </div>
    </div>
  );
}
