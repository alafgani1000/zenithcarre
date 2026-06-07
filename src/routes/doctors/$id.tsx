import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Star, GraduationCap, Award, Calendar, MapPin, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { doctors } from "@/lib/clinic-data";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/doctors/$id")({
  loader: ({ params }) => {
    const doctor = doctors.find((d) => d.id === params.id);
    if (!doctor) throw notFound();
    return { doctor };
  },
  pendingComponent: PageSkeleton,
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.doctor.name} — ${loaderData.doctor.specialty} Specialist` },
      { name: "description", content: loaderData.doctor.bio },
    ],
  }),
  component: DoctorDetail,
});

function DoctorDetail() {
  const { doctor: d } = Route.useLoaderData();

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/doctors" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> All doctors
        </Link>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left */}
          <aside className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden soft-shadow border bg-card sticky top-28">
              <div className="aspect-[4/5]">
                <img src={d.photo} alt={d.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <Badge variant="secondary" className="rounded-full bg-mint text-primary border-0">{d.specialty}</Badge>
                <h1 className="mt-3 font-display text-3xl">{d.name}</h1>
                <p className="text-sm text-muted-foreground">{d.title}{d.subSpecialty ? ` · ${d.subSpecialty}` : ""}</p>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <span className="flex text-amber">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </span>
                  <span className="text-muted-foreground">{d.rating} · {d.reviews} reviews</span>
                </div>
                <div className="mt-5 space-y-2 text-sm">
                  <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {d.days.join(" · ")}</p>
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Wing B · Floor 3</p>
                </div>
                <Button asChild className="rounded-full w-full mt-6 h-11">
                  <Link to="/booking">Book appointment</Link>
                </Button>
              </div>
            </div>
          </aside>

          {/* Right */}
          <div className="lg:col-span-8">
            <Tabs defaultValue="about">
              <TabsList className="rounded-full bg-mint/40 p-1.5">
                <TabsTrigger value="about" className="rounded-full px-5">About</TabsTrigger>
                <TabsTrigger value="schedule" className="rounded-full px-5">Schedule</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-full px-5">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="mt-8 space-y-10">
                <div>
                  <h2 className="font-display text-2xl">Biography</h2>
                  <p className="mt-3 text-foreground/80 leading-relaxed">{d.bio}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="rounded-3xl border bg-card p-6">
                    <GraduationCap className="w-6 h-6 text-primary" />
                    <h3 className="font-display text-lg mt-3">Education</h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {d.education.map((e: string, i: number) => <li key={i}>· {e}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-3xl border bg-card p-6">
                    <Award className="w-6 h-6 text-primary" />
                    <h3 className="font-display text-lg mt-3">Experience</h3>
                    <p className="mt-3 font-display text-3xl text-primary">{d.experience}</p>
                    <p className="text-sm text-muted-foreground mt-1">of clinical practice</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="schedule" className="mt-8">
                <div className="rounded-3xl border bg-card p-6">
                  <h2 className="font-display text-2xl">Weekly schedule</h2>
                  <div className="mt-6 grid grid-cols-7 gap-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
                      const active = d.days.includes(day);
                      return (
                        <div
                          key={day}
                          className={`rounded-2xl p-3 text-center text-sm ${
                            active ? "bg-primary text-primary-foreground" : "bg-mint/30 text-muted-foreground"
                          }`}
                        >
                          <p className="text-xs uppercase tracking-wider">{day}</p>
                          <p className="mt-1 font-medium">{active ? d.hours.split(" – ")[0] : "—"}</p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-6 text-sm text-muted-foreground">
                    Consultation slots: <span className="font-mono text-foreground">{d.hours}</span>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-8 space-y-4">
                {[
                  { name: "Lina W.", text: "Sangat sabar dan menjelaskan dengan detail. Pengalaman terbaik!", stars: 5 },
                  { name: "Bayu R.", text: "Profesional, ruang konsultasi nyaman, antrian tepat waktu.", stars: 5 },
                  { name: "Sari M.", text: "Diagnosa akurat dan biaya transparan. Recommended.", stars: 4 },
                ].map((r, i) => (
                  <div key={i} className="rounded-3xl border bg-card p-6">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{r.name}</p>
                      <span className="flex text-amber">
                        {Array.from({ length: r.stars }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-foreground/80">{r.text}</p>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
