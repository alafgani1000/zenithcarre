import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { toast } from "sonner";
import { PageHero } from "@/components/layout/PageHero";

import { PageSkeleton } from "@/components/layout/PageSkeleton";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  pendingComponent: PageSkeleton,
  head: () => ({
    meta: [
      { title: "Contact & Location — ZenithCare Prime Clinic" },
      { name: "description", content: "Get in touch with ZenithCare Prime Clinic in Jakarta. Phone lines, WhatsApp, email, map directions, and parking info." },
    ],
  }),
});

const faqs = [
  { q: "Do you accept BPJS and private insurance?", a: "Yes — we accept BPJS, Allianz, AXA, Prudential and most major providers. Please bring your card and ID on the day of your visit." },
  { q: "How early should I arrive for my appointment?", a: "We recommend 10–15 minutes early so our front desk can verify your details and you can relax in our lounge." },
  { q: "Can I reschedule online?", a: "Absolutely. Use the link in your confirmation message or call our care line — rescheduling is free up to 4 hours before your slot." },
  { q: "Do you offer telemedicine consultations?", a: "Yes, several of our doctors offer secure video consults. You'll see the option when booking compatible services." },
  { q: "Is parking available?", a: "Yes, complimentary patient parking is available in basement levels B1 and B2 of the building." },
  { q: "Do you have a pharmacy on site?", a: "Yes, our on-site pharmacy is open during clinic hours and most prescriptions are filled in under 10 minutes." },
];

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="We'd love to hear from you" subtitle="Questions, feedback or partnership ideas — drop us a line." />

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Message sent!", { description: "We'll get back to you within 24 hours." });
              (e.target as HTMLFormElement).reset();
            }}
            className="rounded-3xl border bg-card p-7 soft-shadow space-y-5"
          >
            <h2 className="font-display text-2xl">Send us a message</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">Name</Label>
                <Input required className="mt-2" placeholder="Your name" />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">Email</Label>
                <Input required type="email" className="mt-2" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Subject</Label>
              <Input required className="mt-2" placeholder="How can we help?" />
            </div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Message</Label>
              <Textarea required rows={6} className="mt-2" placeholder="Tell us a bit more..." />
            </div>
            <Button type="submit" className="rounded-full w-full h-11">Send message</Button>
          </form>

          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <InfoCard icon={MapPin} title="Visit us" value="42 Wellness Ave, South Jakarta 12190" />
              <InfoCard icon={Phone} title="Call us" value="+62 21 5000 8800" />
              <InfoCard icon={Mail} title="Email" value="care@zenithcareprime.com" />
              <InfoCard icon={MessageCircle} title="WhatsApp" value="+62 812 9000 8800" />
            </div>
            <div className="rounded-3xl border bg-card p-6 soft-shadow">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                <p className="font-medium text-success">Open now · closes 21:00</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-foreground/80"><Clock className="w-4 h-4 text-primary" /> Mon–Fri 07:00–21:00</div>
                <div className="flex items-center gap-2 text-foreground/80"><Clock className="w-4 h-4 text-primary" /> Sat 08:00–18:00</div>
                <div className="flex items-center gap-2 text-foreground/80"><Clock className="w-4 h-4 text-primary" /> Sun 09:00–15:00</div>
                <div className="flex items-center gap-2 text-foreground/80"><Clock className="w-4 h-4 text-primary" /> Emergency 24/7</div>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden border soft-shadow">
              <iframe
                title="Clinic location"
                src="https://www.google.com/maps?q=jakarta&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.25em] text-primary font-medium">FAQ</p>
            <h2 className="mt-3 font-display text-4xl">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border bg-card px-5">
                <AccordionTrigger className="text-left font-medium hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon: Icon, title, value }: { icon: typeof Phone; title: string; value: string }) {
  return (
    <div className="rounded-3xl border bg-card p-5 soft-shadow">
      <span className="w-10 h-10 grid place-items-center rounded-xl bg-mint text-primary">
        <Icon className="w-5 h-5" />
      </span>
      <p className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">{title}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
