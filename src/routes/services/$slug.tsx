import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, DollarSign, ShieldCheck, ChevronRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services, doctors } from "@/lib/clinic-data";
import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  pendingComponent: PageSkeleton,
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.service.name} Service — ZenithCare Prime Clinic` },
      { name: "description", content: loaderData.service.description },
    ],
  }),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();

  // Find doctors who practice this specialty
  const serviceDoctors = doctors.filter((d) => service.doctors.includes(d.name));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mesh-hero absolute inset-0 -z-10 opacity-70" />
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to services
          </Link>
          <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{service.category}</Badge>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">{service.name}</h1>
          <p className="mt-6 text-lg text-foreground/70 max-w-2xl leading-relaxed">
            {service.description}
          </p>
        </div>
      </section>

      {/* Details Cards */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="rounded-3xl border bg-card p-6 soft-shadow flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-mint grid place-items-center text-primary shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Session Duration</p>
                  <p className="font-semibold text-lg mt-1">{service.duration}</p>
                </div>
              </div>

              <div className="rounded-3xl border bg-card p-6 soft-shadow flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-mint grid place-items-center text-primary shrink-0">
                  <DollarSign className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Estimated Cost</p>
                  <p className="font-mono font-semibold text-lg text-primary mt-1">{service.priceRange}</p>
                </div>
              </div>

              <div className="rounded-3xl border bg-card p-6 soft-shadow flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-mint grid place-items-center text-primary shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">BPJS Coverage</p>
                  <p className="font-semibold text-lg mt-1">
                    {service.category === "General" ? "Full Coverage" : "Co-pay Available"}
                  </p>
                </div>
              </div>
            </div>

            {/* About the Service */}
            <div className="space-y-4">
              <h2 className="font-display text-3xl">What to expect</h2>
              <p className="text-foreground/80 leading-relaxed">
                Our {service.name} department operates with state-of-the-art diagnostic and clinical equipment. Whether you are coming in for an initial consultation, diagnostic screenings, or long-term management, our clinical coordinators and medical professionals work together to ensure a seamless experience.
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 pt-4">
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-primary" /> Board-certified medical specialists
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-primary" /> Modern, sterile clinical environments
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-primary" /> Seamless integration with pharmacy & lab
                </li>
                <li className="flex items-center gap-2 text-sm text-foreground/80">
                  <span className="w-2 h-2 rounded-full bg-primary" /> Full digital medical record records
                </li>
              </ul>
            </div>

            {/* Specialits Section */}
            <div className="space-y-6">
              <h2 className="font-display text-3xl">Specialists in this field</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {serviceDoctors.map((d) => (
                  <Link
                    key={d.id}
                    to="/doctors/$id"
                    params={{ id: d.id }}
                    className="group rounded-3xl bg-card border p-5 flex gap-4 items-center soft-shadow hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <img src={d.photo} alt={d.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20 shrink-0" />
                    <div>
                      <h4 className="font-display text-lg group-hover:text-primary transition-colors">{d.name}</h4>
                      <p className="text-xs text-muted-foreground">{d.title} · {d.experience} exp</p>
                      <div className="flex items-center gap-1.5 mt-1 text-xs">
                        <span className="flex text-amber">
                          <Star className="w-3 h-3 fill-current" />
                        </span>
                        <span className="text-muted-foreground">{d.rating} ({d.reviews} reviews)</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar Booking CTA */}
          <aside className="lg:col-span-4">
            <div className="rounded-3xl border bg-card p-6 sm:p-8 space-y-6 sticky top-28 soft-shadow">
              <h3 className="font-display text-2xl">Book an Appointment</h3>
              <p className="text-sm text-muted-foreground">
                Ready to schedule your visit? Reserve your slot in less than 60 seconds. Our coordinator will contact you shortly after.
              </p>
              
              <div className="space-y-4">
                <Button asChild size="lg" className="rounded-full w-full">
                  <Link to="/booking" search={{ service: service.slug }}>
                    <Calendar className="w-4 h-4" /> Book online now
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full w-full">
                  <a href={`https://wa.me/6281290008800?text=Hi%20ZenithCare%20Prime%2C%20I'd%20like%20to%20book%20a%20${encodeURIComponent(service.name)}%20consultation`} target="_blank" rel="noopener noreferrer">
                    Chat with coordinator
                  </a>
                </Button>
              </div>

              <div className="border-t pt-5 text-center">
                <p className="text-xs text-muted-foreground">
                  No booking fee. Cancel or reschedule easily.
                </p>
              </div>
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}
