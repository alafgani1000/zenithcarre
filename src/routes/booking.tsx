import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronRight, ChevronLeft, CalendarCheck, Sparkles, Share2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { doctors, services } from "@/lib/clinic-data";
import { PageHero } from "@/components/layout/PageHero";
import { validateStep } from "@/lib/booking-schema";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/booking")({
  component: BookingPage,
  pendingComponent: PageSkeleton,
  head: () => ({
    meta: [
      { title: "Book Appointment — ZenithCare Prime Clinic" },
      { name: "description", content: "Reserve your appointment in 60 seconds with our easy 5-step booking wizard." },
    ],
  }),
});

const steps = ["Service", "Schedule", "Patient", "Confirm", "Done"];

function BookingPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    service: services[0].slug,
    doctor: doctors[0].id,
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    dob: "",
    gender: "",
    notes: "",
    payment: "self",
  });

  const [errors, setErrors] = useState<string[]>([]);

  const update = <K extends keyof typeof data>(k: K, v: (typeof data)[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const tryNext = () => {
    const result = validateStep(step, data);
    if (result === true) {
      setErrors([]);
      if (step === 3) toast.success("Appointment confirmed!", { description: "A confirmation has been sent via WhatsApp." });
      setStep((s) => Math.min(s + 1, steps.length - 1));
    } else {
      setErrors(result);
      toast.error("Please fill in all required fields");
    }
  };
  const prev = () => { setErrors([]); setStep((s) => Math.max(s - 1, 0)); };

  return (
    <>
      <PageHero eyebrow="Book an Appointment" title="Reserve your slot in 60 seconds" />

      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-6">
          {/* Progress */}
          <div className="rounded-3xl border bg-card p-6 soft-shadow">
            <div className="flex items-center justify-between">
              {steps.map((label, i) => (
                <div key={label} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-9 h-9 grid place-items-center rounded-full text-sm font-medium transition-colors ${
                        i < step
                          ? "bg-primary text-primary-foreground"
                          : i === step
                          ? "bg-amber text-foreground ring-4 ring-amber/30"
                          : "bg-mint text-muted-foreground"
                      }`}
                    >
                      {i < step ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <p className={`mt-2 text-xs ${i === step ? "text-primary font-medium" : "text-muted-foreground"} hidden sm:block`}>
                      {label}
                    </p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 -mt-6 ${i < step ? "bg-primary" : "bg-mint"}`} />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10">
              {step === 0 && <StepService data={data} update={update} />}
              {step === 1 && <StepSchedule data={data} update={update} />}
              {step === 2 && <StepPatient data={data} update={update} />}
              {step === 3 && <StepConfirm data={data} update={update} />}
              {step === 4 && <StepDone />}
            </div>

            {/* Validation errors */}
            {errors.length > 0 && (
              <div className="mt-6 rounded-2xl border-2 border-destructive/30 bg-destructive/5 p-4">
                <div className="flex items-center gap-2 text-destructive font-medium text-sm mb-2">
                  <AlertCircle className="w-4 h-4" />
                  Please fix the following:
                </div>
                <ul className="space-y-1">
                  {errors.map((e, i) => (
                    <li key={i} className="text-sm text-destructive/80 pl-6">• {e}</li>
                  ))}
                </ul>
              </div>
            )}

            {step < steps.length - 1 && (
              <div className="mt-6 flex justify-between border-t pt-6">
                <Button variant="outline" onClick={prev} disabled={step === 0} className="rounded-full">
                  <ChevronLeft className="w-4 h-4" /> Back
                </Button>
                <Button onClick={tryNext} className="rounded-full">
                  {step === 3 ? "Confirm appointment" : "Continue"}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

type D = {
  service: string; doctor: string; date: string; time: string;
  name: string; phone: string; email: string; dob: string; gender: string;
  notes: string; payment: string;
};
type Upd = <K extends keyof D>(k: K, v: D[K]) => void;

function StepService({ data, update }: { data: D; update: Upd }) {
  const doctorOptions = doctors.filter((d) => {
    const s = services.find((x) => x.slug === data.service);
    return s ? s.doctors.includes(d.name) : true;
  });
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-2xl">Choose a service</h3>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {services.map((s) => {
            const Icon = s.icon;
            const active = data.service === s.slug;
            return (
              <button
                key={s.slug}
                onClick={() => {
                  update("service", s.slug);
                  const first = doctors.find((d) => s.doctors.includes(d.name));
                  if (first) update("doctor", first.id);
                }}
                className={`text-left rounded-2xl p-4 border-2 transition-all ${
                  active ? "border-primary bg-mint/40" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-mint grid place-items-center text-primary">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.duration} · {s.priceRange}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl">Choose a doctor</h3>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {(doctorOptions.length ? doctorOptions : doctors).map((d) => {
            const active = data.doctor === d.id;
            return (
              <button
                key={d.id}
                onClick={() => update("doctor", d.id)}
                className={`text-left rounded-2xl p-4 border-2 transition-all flex gap-3 items-center ${
                  active ? "border-primary bg-mint/40" : "border-border hover:border-primary/40"
                }`}
              >
                <img src={d.photo} alt={d.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                <div>
                  <p className="font-medium">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.specialty}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepSchedule({ data, update }: { data: D; update: Upd }) {
  const today = new Date();
  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });
  const slots = {
    Morning: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30"],
    Afternoon: ["13:00", "13:30", "14:00", "14:30", "15:00"],
    Evening: ["18:00", "18:30", "19:00", "19:30", "20:00"],
  } as const;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-2xl">Pick a date</h3>
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-7 gap-2">
          {days.map((d, i) => {
            const key = d.toISOString().slice(0, 10);
            const active = data.date === key;
            return (
              <button
                key={key}
                onClick={() => update("date", key)}
                disabled={i === 0 && d.getHours() > 20}
                className={`rounded-2xl p-3 text-center transition-all ${
                  active ? "bg-primary text-primary-foreground" : "bg-mint/40 hover:bg-mint"
                }`}
              >
                <p className="text-xs uppercase tracking-wider">{d.toLocaleDateString("en", { weekday: "short" })}</p>
                <p className="mt-1 font-display text-xl">{d.getDate()}</p>
                <p className="text-[10px] opacity-70">{d.toLocaleDateString("en", { month: "short" })}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl">Pick a time</h3>
        <div className="mt-4 space-y-5">
          {(Object.keys(slots) as (keyof typeof slots)[]).map((part) => (
            <div key={part}>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{part}</p>
              <div className="flex flex-wrap gap-2">
                {slots[part].map((t, i) => {
                  const status = i % 5 === 0 ? "full" : i % 3 === 0 ? "limited" : "open";
                  const active = data.time === t;
                  return (
                    <button
                      key={t}
                      disabled={status === "full"}
                      onClick={() => update("time", t)}
                      className={`px-4 py-2 rounded-full text-sm font-mono transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : status === "full"
                          ? "bg-mint/30 text-muted-foreground line-through cursor-not-allowed"
                          : status === "limited"
                          ? "bg-amber/30 hover:bg-amber/50"
                          : "bg-mint/40 hover:bg-mint"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground flex gap-4">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-mint" /> Available</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber" /> Limited</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-foreground/20" /> Full</span>
        </p>
      </div>
    </div>
  );
}

function StepPatient({ data, update }: { data: D; update: Upd }) {
  return (
    <div className="space-y-5">
      <h3 className="font-display text-2xl">Tell us about you</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full name *">
          <Input value={data.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" />
        </Field>
        <Field label="Date of birth *">
          <Input type="date" value={data.dob} onChange={(e) => update("dob", e.target.value)} />
        </Field>
        <Field label="Phone / WhatsApp *">
          <Input value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+62 8xx" />
        </Field>
        <Field label="Email">
          <Input type="email" value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
        </Field>
        <Field label="Gender *">
          <RadioGroup value={data.gender} onValueChange={(v) => update("gender", v)} className="flex gap-4 mt-2">
            {["Female", "Male", "Other"].map((g) => (
              <div key={g} className="flex items-center gap-2">
                <RadioGroupItem value={g} id={g} />
                <Label htmlFor={g}>{g}</Label>
              </div>
            ))}
          </RadioGroup>
        </Field>
        <Field label="Insurance / BPJS number">
          <Input placeholder="Optional" />
        </Field>
      </div>
      <Field label="What brings you in? *">
        <Textarea
          value={data.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Briefly describe your symptoms or reason for the visit."
          rows={4}
        />
      </Field>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function StepConfirm({ data, update }: { data: D; update: Upd }) {
  const service = services.find((s) => s.slug === data.service);
  const doctor = doctors.find((d) => d.id === data.doctor);
  return (
    <div className="space-y-6">
      <h3 className="font-display text-2xl">Confirm your visit</h3>
      <div className="rounded-2xl border-2 border-dashed border-primary/30 p-5 bg-mint/30 space-y-3 text-sm">
        <Row k="Service" v={service?.name} />
        <Row k="Doctor" v={doctor?.name} />
        <Row k="Date" v={data.date || "—"} />
        <Row k="Time" v={data.time || "—"} />
        <Row k="Patient" v={data.name || "—"} />
        <Row k="Contact" v={data.phone || "—"} />
        <Row k="Estimated" v={service?.priceRange} />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Payment method</p>
        <RadioGroup value={data.payment} onValueChange={(v) => update("payment", v)} className="grid sm:grid-cols-2 gap-2">
          {[
            { v: "self", l: "Self-pay" },
            { v: "bpjs", l: "BPJS" },
            { v: "insurance", l: "Private insurance" },
            { v: "clinic", l: "Pay at clinic" },
          ].map((o) => (
            <Label
              key={o.v}
              htmlFor={o.v}
              className={`flex items-center gap-3 rounded-2xl border-2 p-4 cursor-pointer ${
                data.payment === o.v ? "border-primary bg-mint/40" : "border-border"
              }`}
            >
              <RadioGroupItem value={o.v} id={o.v} />
              <span>{o.l}</span>
            </Label>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium text-right">{v}</span>
    </div>
  );
}

function StepDone() {
  const code = "MCP-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  return (
    <div className="text-center py-6">
      <div className="mx-auto w-20 h-20 rounded-full bg-success/15 grid place-items-center text-success">
        <CalendarCheck className="w-10 h-10" />
      </div>
      <h3 className="mt-6 font-display text-3xl">You're booked!</h3>
      <p className="mt-2 text-muted-foreground max-w-md mx-auto">
        Your appointment is confirmed. We've sent the details to your phone and email.
      </p>
      <Badge variant="secondary" className="mt-6 font-mono text-base rounded-full bg-mint text-primary border-0 px-5 py-2">
        {code}
      </Badge>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="outline" className="rounded-full">
          <Sparkles className="w-4 h-4" /> Add to calendar
        </Button>
        <Button variant="outline" className="rounded-full">
          <Share2 className="w-4 h-4" /> Share via WhatsApp
        </Button>
        <Button asChild className="rounded-full">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
