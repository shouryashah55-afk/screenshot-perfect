import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

import { categories } from "@/data/catalog";

import { Logo } from "./Logo";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "All Services" },
  { to: "/professionals", label: "Professionals" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/become-a-professional", label: "Become a Professional" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "/bookings", label: "My Bookings" },
] as const;

const socials = [
  { label: "Facebook", href: "https://www.facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com", icon: Instagram },
  { label: "X (Twitter)", href: "https://x.com", icon: Twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
];

const linkClass = "text-sm text-primary-foreground/70 transition-colors hover:text-brand";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            Home repairs made simple. Find and book trusted local professionals for every job around your home.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Quick links</h3>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Service categories</h3>
          <ul className="mt-4 space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to="/services/$category" params={{ category: c.slug }} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              2nd Floor, Sample Business Park, Andheri East, Mumbai 400069
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <a href="tel:+910000000000" className="hover:text-brand">
                +91 00000 00000
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <a href="mailto:hello@fixora.example" className="hover:text-brand">
                hello@fixora.example
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-primary-foreground/50">Placeholder contact details.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FIXORA. Demo product with sample data.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-brand">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-brand">
              Terms and Conditions
            </Link>
            <Link to="/faq" className="hover:text-brand">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
