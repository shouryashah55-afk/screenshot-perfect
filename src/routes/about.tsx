import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, Handshake, HeartHandshake } from "lucide-react";

import heroImage from "@/assets/hero.jpg";
import { PageHero } from "@/components/site/bits";
import { Testimonials } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { allServices, categories } from "@/data/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo("About Us", "FIXORA connects households with local home repair and maintenance professionals through simple booking and clear pricing."),
  }),
  component: About,
});

const values = [
  { icon: Eye, title: "Clarity first", text: "A starting price and a clear description before you book, every time." },
  { icon: Handshake, title: "Fair to professionals", text: "Skilled people deserve steady work and a reputation they own." },
  { icon: HeartHandshake, title: "Respect for your home", text: "Punctual visits, tidy work and honest advice." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Making home repairs simple for every household">
        FIXORA connects customers with local home repair and maintenance professionals.
      </PageHero>
      <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-primary">Why we're building FIXORA</h2>
          <p className="mt-4 text-muted-foreground">
            Finding someone reliable to fix a leaking tap or service an AC usually means asking neighbours,
            calling around and hoping for the best. FIXORA brings discovery, comparison and booking into one
            calm, simple experience.
          </p>
          <p className="mt-4 text-muted-foreground">
            This is an early demo of the product. It currently showcases {allServices.length} services across{" "}
            {categories.length} categories using sample professionals and illustrative prices.
          </p>
          <Button variant="brand" size="xl" asChild className="mt-8">
            <Link to="/services">Explore services</Link>
          </Button>
        </div>
        <img src={heroImage} alt="A FIXORA professional ready for a home visit" loading="lazy" width={1280} height={1024} className="aspect-[5/4] w-full rounded-3xl object-cover shadow-lift" />
      </section>
      <section className="container-page pb-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border bg-card p-6 shadow-card">
              <Icon className="size-7 text-brand" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Testimonials />
    </>
  );
}
