import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  ShieldCheck,
  Clock,
  CreditCard,
  Smartphone,
  Star,
  Quote,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { services, doctors, posts, testimonials, stats } from "@/lib/clinic-data";
import { images } from "@/lib/images";
import { AnimateOnScroll } from "@/hooks/use-animate-on-scroll";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "ZenithCare Prime Clinic — Premium & Modern Clinical Care in Jakarta" },
      {
        name: "description",
        content:
          "ZenithCare Prime Clinic provides world-class family medicine, cardiology, pediatrics, orthopedics, and dental services with 25+ board-certified doctors. Book online.",
      },
    ],
  }),
});

function HomePage() {
  return (
    <>
      <Hero />
      <AnimateOnScroll>
        <Services />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <FeaturedDoctors />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <WhyChooseUs />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <Testimonials />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <BlogPreview />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <CTABanner />
      </AnimateOnScroll>
    </>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mesh-hero grain absolute inset-0 -z-10" />
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl -z-10" />
      <div className="absolute top-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-amber/20 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-6 pt-12 lg:pt-20 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <Badge variant="secondary" className="rounded-full px-4 py-1.5 bg-white/70 backdrop-blur border-primary/20">
            <span className="w-2 h-2 rounded-full bg-success mr-2 animate-pulse" />
            Now accepting same-day appointments
          </Badge>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-foreground">
            Your health,
            <br />
            <span className="italic text-primary">our priority.</span>
          </h1>
          <p className="mt-6 text-lg text-foreground/70 max-w-xl">
            A warm, modern clinic where 25+ board-certified specialists deliver care
            that feels personal — backed by the precision of a premium hospital.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7 h-12 text-base">
              <Link to="/booking">
                <Calendar className="w-4 h-4" />
                Book an Appointment
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7 h-12 text-base border-foreground/20">
              <Link to="/services">
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Floating stat cards */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((s, i) => (
              <Counter key={i} label={s.label} value={s.value} delay={i * 150} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden soft-shadow">
            <img
              src={images.hero.main}
              alt="Doctor caring for a patient"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
          </div>

          {/* Floating card */}
          <div className="absolute -left-4 lg:-left-12 bottom-10 glass rounded-2xl p-4 w-64 soft-shadow">
            <div className="flex items-center gap-3">
              <img
                src={images.hero.doctorCard}
                alt="Dr. Amelia"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-primary"
              />
              <div>
                <p className="text-sm font-semibold">Dr. Amelia Hartono</p>
                <p className="text-xs text-muted-foreground">Cardiology · Today</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </span>
              <span className="text-muted-foreground">4.9 · 312 reviews</span>
            </div>
          </div>

          <div className="absolute -right-2 top-10 glass rounded-2xl p-3 soft-shadow flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-success" />
            <span className="text-sm font-medium">Open until 21:00</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({ label, value, delay }: { label: string; value: string; delay: number }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={`glass rounded-2xl px-4 py-3 soft-shadow transition-all duration-700 ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      <p className="font-display text-2xl text-primary">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Our Care</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Specialties designed around <em className="text-primary">you</em>
            </h2>
          </div>
          <Link to="/services" className="text-primary font-medium inline-flex items-center gap-2 group">
            View all services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                to="/services"
                className="group relative rounded-3xl border bg-card p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 soft-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-mint grid place-items-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 font-display text-xl">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Learn more <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- DOCTORS ---------- */
function FeaturedDoctors() {
  const [filter, setFilter] = useState<"All" | "General" | "Specialist" | "Dental">("All");
  const filtered = filter === "All" ? doctors : doctors.filter((d) => d.category === filter);

  return (
    <section className="py-24 bg-gradient-to-b from-mint/30 to-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Meet the Team</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Doctors you can <em className="text-primary">trust</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "General", "Specialist", "Dental"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border hover:border-primary/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, 6).map((d) => (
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
                <p className="text-sm text-muted-foreground">{d.title}</p>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <span className="flex text-amber">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </span>
                  <span className="text-muted-foreground">{d.rating} · {d.reviews}</span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Practice: {d.days.join(" · ")}</p>
                <div className="mt-5 flex gap-2">
                  <Button asChild variant="outline" size="sm" className="rounded-full flex-1">
                    <Link to="/doctors/$id" params={{ id: d.id }}>View profile</Link>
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
  );
}

/* ---------- WHY CHOOSE US ---------- */
function WhyChooseUs() {
  const reasons = [
    { icon: ShieldCheck, title: "Board-certified & experienced", text: "Every doctor on our team is licensed, peer-reviewed and continually trained." },
    { icon: Clock, title: "Open 7 days · 07:00–21:00", text: "Evening and weekend slots designed around modern, busy lives." },
    { icon: CreditCard, title: "BPJS & private insurance", text: "We accept major insurance providers and offer transparent self-pay rates." },
    { icon: Smartphone, title: "Effortless online booking", text: "Reserve, reschedule and receive medical records — all from your phone." },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-square rounded-[2.5rem] overflow-hidden soft-shadow">
            <img
              src={images.whyUs.interior}
              alt="Modern clinic interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden sm:block bg-amber rounded-3xl p-6 w-56 soft-shadow">
            <p className="font-display text-3xl text-foreground">15+</p>
            <p className="text-sm text-foreground/80 mt-1">years caring for families in Jakarta</p>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Why ZenithCare Prime</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            A clinic that feels less <em className="text-primary">clinical</em>.
          </h2>
          <p className="mt-4 text-foreground/70 max-w-lg">
            We've reimagined what healthcare can feel like — warm spaces, respectful schedules, and doctors who actually listen.
          </p>
          <ul className="mt-10 space-y-6">
            {reasons.map((r, i) => (
              <li key={i} className="flex gap-4">
                <span className="shrink-0 w-12 h-12 rounded-2xl bg-mint grid place-items-center text-primary">
                  <r.icon className="w-6 h-6" />
                </span>
                <div>
                  <h4 className="font-display text-lg">{r.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[i];
  return (
    <section className="py-24 bg-gradient-to-b from-background via-mint/40 to-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Quote className="w-10 h-10 text-primary mx-auto" />
        <blockquote
          key={i}
          className="mt-6 font-display text-2xl sm:text-3xl leading-snug text-foreground animate-in fade-in duration-700"
        >
          "{t.text}"
        </blockquote>
        <div className="mt-8 flex flex-col items-center gap-2">
          <img src={t.photo} alt={t.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-primary" />
          <p className="font-medium">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.role}</p>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-1.5 bg-foreground/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BLOG PREVIEW ---------- */
function BlogPreview() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Health Tips</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">From our specialists</h2>
          </div>
          <Link to="/blog" className="text-primary font-medium inline-flex items-center gap-2 group">
            All articles
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug} className="group rounded-3xl bg-card border overflow-hidden soft-shadow hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{p.category}</Badge>
                  <span className="text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="mt-4 font-display text-xl leading-snug group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTABanner() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground p-10 sm:p-16 soft-shadow">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-5xl leading-tight">
                Don't put your health on hold.
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-md">
                Book today and a care coordinator will confirm your appointment within minutes.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="glass rounded-2xl p-3 flex flex-col sm:flex-row gap-2"
            >
              <Input placeholder="Your name" className="rounded-xl bg-white/90 border-0" />
              <Input placeholder="Phone number" className="rounded-xl bg-white/90 border-0" />
              <Button className="rounded-xl bg-amber hover:bg-amber/90 text-foreground">
                <Check className="w-4 h-4" /> Request callback
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
