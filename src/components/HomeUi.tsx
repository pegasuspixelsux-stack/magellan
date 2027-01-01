import { ArrowUpRight } from 'lucide-react';

/** Shared layout for the homepage: one container, one vertical rhythm, one card. */
export const container = 'mx-auto w-full max-w-7xl px-5 md:px-8';
export const surface =
  'rounded-2xl md:rounded-3xl overflow-hidden bg-[#FAFAFA] border border-neutral-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.04)]';
export const card = `${surface} transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]`;
export const grid = 'grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8 lg:grid-cols-3';
export const cta =
  'btn inline-block rounded-full bg-accent-cta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover';

/** Blurred circle with an arrow, on the lower right corner of a card image. */
export function CardArrow() {
  return (
    <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-md">
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}

/** 4:3 photo card with the count, title and text over the bottom of the image. */
export function OverlayCard({ href, image, eyebrow, title, text }: { href: string; image: string; eyebrow?: string; title: string; text: string }) {
  return (
    <a href={href} className={`${card} relative flex aspect-[4/3] flex-col justify-end p-4 text-white md:p-5`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative photo */}
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <span className="relative block pr-14">
        {eyebrow && <span className="block text-xs font-semibold uppercase tracking-widest">{eyebrow}</span>}
        <span className="mt-1 block truncate text-2xl font-semibold tracking-tight">{title}</span>
        <span className="mt-1 block text-sm">{text}</span>
      </span>
      <CardArrow />
    </a>
  );
}

export function Section({ id, title, subtitle, children }: { id?: string; title?: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 bg-white py-10 md:py-16">
      <div className={container}>
        {title && (
          <header className="mb-5 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#163A4D]">{title}</h2>
            {subtitle && <p className="mt-1 text-neutral-500">{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
