import { BadgeCheck, Quote, Star } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { getInitials } from '../utils/contact';
import { SectionHeading } from './SectionHeading';
import { Stars } from './Stars';

export function Testimonials() {
  const { testimonials, sections, stats } = clinicConfig;

  return (
    <section
      id="opiniones"
      aria-labelledby="testimonials-title"
      className="scroll-mt-24 bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            id="testimonials-title"
            eyebrow={sections.testimonials.eyebrow}
            title={sections.testimonials.title}
            description={sections.testimonials.description}
          />

          <div className="mt-6 inline-flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-sm lg:mt-0">
            <span className="flex size-10 items-center justify-center rounded-full bg-star/10">
              <Star
                className="size-[18px] fill-star text-star"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">
                {stats.googleRating} de 5
              </p>
              <p className="text-[11px] text-muted">{stats.reviewsLabel}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-[0_12px_36px_-30px_rgba(15,23,42,0.2)]"
            >
              <div className="flex items-center justify-between">
                <Stars rating={testimonial.rating} size={14} />
                <Quote
                  className="size-5 text-line"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <blockquote className="mt-5 flex-1 text-[15px] leading-7 text-body">
                “{testimonial.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand-dark">
                  {getInitials(testimonial.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-ink">
                    {testimonial.name}
                  </p>
                  <p className="truncate text-[12px] text-muted">
                    {testimonial.treatment}
                  </p>
                </div>
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-muted">
                  <BadgeCheck
                    className="size-3.5 text-brand-dark"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  Google
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
