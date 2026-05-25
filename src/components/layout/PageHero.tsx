export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mesh-hero absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-primary font-medium">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-foreground/70 max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
