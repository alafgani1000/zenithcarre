import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/clinic-data";
import { PageHero } from "@/components/layout/PageHero";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const categories = ["All", "General", "Specialist", "Dental"] as const;

function ServicesPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? services : services.filter((s) => s.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Care for every chapter of life"
        subtitle="From routine check-ups to specialist consultations — explore our full menu of care."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-9">
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cat === c ? "bg-primary text-primary-foreground" : "bg-card border hover:border-primary/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {filtered.map((s) => {
                const Icon = s.icon;
                return (
                  <article key={s.slug} className="rounded-3xl border bg-card p-6 soft-shadow hover:border-primary/40 hover:-translate-y-0.5 transition-all">
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-mint grid place-items-center text-primary">
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">
                        {s.category}
                      </Badge>
                    </div>
                    <h3 className="mt-5 font-display text-2xl">{s.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-muted-foreground">Duration</dt>
                        <dd className="font-medium mt-0.5">{s.duration}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-muted-foreground">Range</dt>
                        <dd className="font-mono text-primary mt-0.5">{s.priceRange}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-xs text-muted-foreground">
                      With: {s.doctors.join(" · ")}
                    </p>
                    <Button asChild className="rounded-full w-full mt-5">
                      <Link to="/booking">
                        Book this service <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-3">
            <div className="rounded-3xl bg-primary text-primary-foreground p-7 sticky top-28 soft-shadow">
              <Badge className="bg-amber text-foreground hover:bg-amber border-0 rounded-full">24/7</Badge>
              <h3 className="font-display text-2xl mt-4">Emergency line</h3>
              <p className="text-sm text-primary-foreground/80 mt-2">
                In a medical emergency, call us anytime. Our team responds within 30 seconds.
              </p>
              <a href="tel:+62215000800" className="mt-5 block font-mono text-2xl tracking-tight">
                +62 21 5000 8800
              </a>
              <div className="mt-5 flex items-center gap-2 text-xs text-primary-foreground/80">
                <Clock className="w-3.5 h-3.5" /> Always answered. Always.
              </div>
              <Button asChild variant="secondary" className="rounded-full w-full mt-5 bg-white text-primary hover:bg-white/90">
                <a href="tel:+62215000800">
                  <Phone className="w-4 h-4" /> Call now
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function PageHeroLocal({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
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
