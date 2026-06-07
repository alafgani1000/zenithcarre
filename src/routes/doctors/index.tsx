import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Star, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { doctors } from "@/lib/clinic-data";
import { PageHero } from "@/components/layout/PageHero";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/doctors/")({
  component: DoctorsPage,
  pendingComponent: () => <PageSkeleton type="grid" />,
  head: () => ({
    meta: [
      { title: "Meet Our Specialists & Doctors — ZenithCare Prime Clinic" },
      {
        name: "description",
        content:
          "Consult our board-certified medical doctors in Jakarta. Booking same-day consultations and walk-ins.",
      },
    ],
  }),
});

const specialties = ["All", ...Array.from(new Set(doctors.map((d) => d.specialty)))];

function DoctorsPage() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All");

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q.toLowerCase()) ||
        d.specialty.toLowerCase().includes(q.toLowerCase());
      const matchSpec = spec === "All" || d.specialty === spec;
      return matchQ && matchSpec;
    });
  }, [q, spec]);

  return (
    <>
      <PageHero
        eyebrow="Our Doctors"
        title="Skilled hands. Warm hearts."
        subtitle="Meet the specialists shaping the next generation of compassionate care."
      />

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl border bg-card p-4 sm:p-5 soft-shadow flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name or specialty..."
                className="pl-11 h-12 rounded-full border-0 bg-mint/40 focus-visible:bg-background"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {specialties.slice(0, 6).map((s) => (
                <button
                  key={s}
                  onClick={() => setSpec(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    spec === s ? "bg-primary text-primary-foreground" : "bg-mint/40 hover:bg-mint"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">{filtered.length} doctors found</p>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((d) => (
              <article key={d.id} className="group rounded-3xl bg-card border overflow-hidden soft-shadow hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-mint">
                  <img src={d.photo} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{d.specialty}</Badge>
                    {d.available ? (
                      <span className="text-xs font-medium text-success flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" /> Available today
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Fully booked</span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-2xl">{d.name}</h3>
                  <p className="text-sm text-muted-foreground">{d.title}{d.subSpecialty ? ` · ${d.subSpecialty}` : ""}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <span className="flex text-amber">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </span>
                    <span className="text-muted-foreground">{d.rating} · {d.reviews} reviews</span>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {d.days.join(" · ")} · {d.hours}
                  </p>
                  <div className="mt-5 flex gap-2">
                    <Button asChild variant="outline" size="sm" className="rounded-full flex-1">
                      <Link to="/doctors/$id" params={{ id: d.id }}>
                        Profile <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                    <Button asChild size="sm" className="rounded-full flex-1">
                      <Link to="/booking">Book</Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
