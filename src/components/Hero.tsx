import { ArrowDown, Check, Star } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { whatsappMessages } from '../utils/contact';
import { HeroVisual } from './HeroVisual';
import { WhatsAppButton } from './WhatsAppButton';

export function Hero() {
  const { hero, stats } = clinicConfig;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 -top-44 size-[34rem] rounded-full bg-brand-soft blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-40 size-[26rem] rounded-full bg-brand-soft/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-9 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="mx-auto w-full min-w-0 max-w-2xl text-center lg:mx-0 lg:text-left">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-surface/90 px-4 py-2 text-[11px] font-semibold text-body shadow-sm backdrop-blur-sm sm:text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <Star
                  className="size-3.5 fill-star text-star"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {stats.googleRating}
              </span>
              <span className="text-muted">en Google Maps</span>
              <span
                className="h-3 w-px bg-line"
                aria-hidden="true"
              />
              <span className="text-muted">{stats.reviewsLabel}</span>
            </div>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[2.4rem] leading-[1.02] tracking-[-0.025em] text-ink min-[360px]:text-[2.6rem] min-[400px]:text-[2.9rem] sm:text-[3.8rem] lg:text-[4.25rem]"
            >
              <span className="block">{hero.title}</span>
              <em className="mt-1 block font-normal italic text-brand-dark">
                {hero.titleAccent}
              </em>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-body sm:mt-6 sm:text-[17px] sm:leading-8 lg:mx-0">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <WhatsAppButton
                message={whatsappMessages.general}
                size="lg"
                className="w-full sm:w-auto lg:px-5 lg:text-sm xl:px-6 xl:text-[15px]"
                ariaLabel={hero.primaryCta}
              >
                {hero.primaryCta}
              </WhatsAppButton>
              <a
                href="#tratamientos"
                className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold text-ink transition-all duration-200 hover:border-brand/30 hover:bg-brand-soft sm:w-auto lg:px-5 lg:text-sm xl:px-6 xl:text-[15px]"
              >
                {hero.secondaryCta}
                <ArrowDown
                  className="size-4 text-muted"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-start">
              {hero.microPoints.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted sm:text-xs"
                >
                  <span className="flex size-4 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                    <Check
                      className="size-2.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
