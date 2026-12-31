import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';

/** Shared layout for the text pages (terms, owner guide). */
export default function LegalPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-24">
        <h1 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">{eyebrow}</h1>
        <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">{title}</p>
        <p className="mt-4 text-muted font-light leading-relaxed">{intro}</p>
        <div className="folder-stack mt-10 -mx-6 pt-10">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="px-6">
      <h2 className="text-lg font-semibold tracking-tight text-primary mb-4">{title}</h2>
      <div className="space-y-3 text-sm text-muted leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
