import { Link } from "@tanstack/react-router";
import { HeartPulse, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t bg-linear-to-b from-background to-mint/40">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
                <HeartPulse className="w-5 h-5" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg">ZenithCare</span>
                <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  Prime Clinic
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm">
              A modern, human-centered clinic delivering trusted care with the warmth of a family practice and the precision of a premium hospital.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <p className="flex items-center gap-2 text-foreground/80">
                <MapPin className="w-4 h-4 text-primary" />
                42 Wellness Avenue, South Jakarta 12190
              </p>
              <p className="flex items-center gap-2 text-foreground/80">
                <Phone className="w-4 h-4 text-primary" />
                +62 21 5000 8800
              </p>
              <p className="flex items-center gap-2 text-foreground/80">
                <Mail className="w-4 h-4 text-primary" />
                care@zenithcareprime.com
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterCol title="Services" links={[
              { to: "/services", label: "Cardiology" },
              { to: "/services", label: "Pediatrics" },
              { to: "/services", label: "Dental" },
              { to: "/services", label: "Neurology" },
            ]} />
            <FooterCol title="Clinic" links={[
              { to: "/doctors", label: "Our Doctors" },
              { to: "/booking", label: "Book Visit" },
              { to: "/blog", label: "Health Tips" },
              { to: "/contact", label: "Contact" },
            ]} />
            <FooterCol title="Hours" links={[
              { to: "#", label: "Mon–Fri 07:00–21:00" },
              { to: "#", label: "Sat 08:00–18:00" },
              { to: "#", label: "Sun 09:00–15:00" },
              { to: "#", label: "Emergency: 24/7" },
            ]} />
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg">Health newsletter</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Weekly tips from our specialists — straight to your inbox.
            </p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="you@example.com" className="rounded-full" />
              <Button type="submit" className="rounded-full">Subscribe</Button>
            </form>
            <div className="mt-6 flex gap-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid place-items-center w-9 h-9 rounded-full border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} ZenithCare Prime Clinic. All rights reserved.{" "}
            Powered by <a href="https://tenggoo.my.id" target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline font-medium">tenggoo.my.id</a>
          </p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h5 className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-medium">{title}</h5>
      <ul className="mt-4 space-y-2.5">
        {links.map((l, i) => (
          <li key={i}>
            <Link to={l.to} className="text-sm text-foreground/80 hover:text-primary transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
