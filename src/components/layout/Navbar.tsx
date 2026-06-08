/**
 * ZenithCare Prime Theme
 * 
 * @file Navbar.tsx
 * @description Main site navigation component featuring a responsive glassmorphic design,
 *              mobile drawer menu, dark mode toggle, and login modal integration.
 * @author alafganigani@gmail.com
 */
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, HeartPulse, Calendar, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";
import { LoginModal } from "./LoginModal";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/doctors", label: "Doctors" },
  { to: "/booking", label: "Schedule" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const { resolved, setTheme } = useTheme();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 transition-all",
          scrolled && "glass rounded-2xl w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] soft-shadow"
        )}
      >
        <nav className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="relative grid place-items-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="w-5 h-5" />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-amber border-2 border-background" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg text-foreground">ZenithCare</span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                Prime Clinic
              </span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active =
                l.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(l.to);
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    preload="intent"
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium transition-colors rounded-full",
                      active
                        ? "text-primary"
                        : "text-foreground/70 hover:text-foreground"
                    )}
                  >
                    {l.label}
                    {active && (
                      <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-primary" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              {resolved === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
            <Button onClick={() => setIsLoginOpen(true)} variant="ghost" className="rounded-full">
              Patient Login
            </Button>
            <Button asChild className="rounded-full">
              <Link to="/booking" preload="intent">
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
            </Button>
          </div>

          <button
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-18 mx-3 rounded-2xl glass soft-shadow overflow-hidden transition-all duration-300",
          open ? "max-h-125 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <ul className="flex flex-col p-4 gap-1">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                preload="intent"
                className="block px-4 py-3 rounded-xl text-foreground/80 hover:bg-muted hover:text-primary font-medium"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2 border-t mt-2 flex flex-col gap-2">
            <button
              onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-foreground/80 hover:bg-muted font-medium"
            >
              {resolved === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {resolved === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
            <Button onClick={() => { setIsLoginOpen(true); setOpen(false); }} variant="outline" className="rounded-full w-full">
              Patient Login
            </Button>
            <Button asChild className="rounded-full w-full">
              <Link to="/booking" preload="intent">Book Appointment</Link>
            </Button>
          </li>
        </ul>
      </div>
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </header>
  );
}
