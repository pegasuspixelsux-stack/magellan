import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';
import { container, surface } from '@/src/components/HomeUi';

/** Shared layout for the text pages (terms, owner guide). */
export default function LegalPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-foreground font-sans antialiased">
      <PublicHeader />
      <main className={`${container} pb-10 pt-24 md:pb-16 md:pt-28`}>
        <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">{eyebrow}</p>
        <h1 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-[#163A4D]">{title}</h1>
        <p className="mt-1 max-w-3xl text-neutral-500">{intro}</p>
        <div className="mt-5 space-y-5 md:mt-8 md:space-y-8">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={`${surface} p-5 md:p-8`}>
      <h2 className="text-lg font-semibold tracking-tight text-primary mb-4">{title}</h2>
      <div className="space-y-3 text-sm text-muted leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
