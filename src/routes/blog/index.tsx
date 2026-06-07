import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/lib/clinic-data";
import { PageHero } from "@/components/layout/PageHero";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
  pendingComponent: () => <PageSkeleton type="grid" />,
  head: () => ({
    meta: [
      { title: "Health Tips & Blog — ZenithCare Prime Clinic" },
      { name: "description", content: "Practical, evidence-based articles from our specialists to help you live well." },
    ],
  }),
});

function BlogPage() {
  const [q, setQ] = useState("");
  const filtered = posts.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()));
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      <PageHero eyebrow="Health Tips" title="Insight from our specialists" subtitle="Practical, evidence-based articles to help you live well." />

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {filtered.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-3xl bg-card border overflow-hidden soft-shadow hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs">
                      <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{p.category}</Badge>
                      <span className="text-muted-foreground">{p.date} · {p.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border bg-card p-6">
              <h3 className="font-display text-lg">Search articles</h3>
              <div className="relative mt-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="pl-10 rounded-full" />
              </div>
            </div>
            <div className="rounded-3xl border bg-card p-6">
              <h3 className="font-display text-lg">Categories</h3>
              <ul className="mt-3 space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <button onClick={() => setQ(c)} className="text-sm text-foreground/80 hover:text-primary">· {c}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-primary text-primary-foreground p-6">
              <h3 className="font-display text-lg">Most read</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {posts.slice(0, 3).map((p) => (
                  <li key={p.slug} className="border-b border-white/10 pb-3 last:border-0">
                    <p className="font-medium leading-snug">{p.title}</p>
                    <p className="text-xs text-primary-foreground/70 mt-1">{p.category} · {p.readTime}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
