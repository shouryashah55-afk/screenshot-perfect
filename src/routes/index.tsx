import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, MapPin, Search, ShieldCheck, Star } from "lucide-react";
import { useState, type FormEvent } from "react";

import heroImage from "@/assets/hero.jpg";
import { CategoryCard, IllustrativeNote, ProCard, SectionHeading, ServiceCard } from "@/components/site/bits";
import { HowItWorksSteps, ProCta, Testimonials, TrustSafety } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { categories, popularSearches, popularServices } from "@/data/catalog";
import { professionals } from "@/data/professionals";
import { locationStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { isValidPin } from "@/lib/validation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "Home Repairs Made Simple",
      "Find trusted professionals for every home repair. Book plumbers, electricians, AC technicians, carpenters and cleaners near you in a few clicks.",
    ),
  }),
  component: Index,
});

function HeroSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const place = area.trim();
    if (/^\d+$/.test(place) && !isValidPin(place)) {
      setError("Enter a valid 6-digit PIN code");
      return;
    }
    setError("");
    if (place) locationStore.set(place);
    void navigate({ to: "/services", search: q.trim() ? { q: q.trim() } : {} });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8">
      <div className="grid gap-2 rounded-2xl border bg-card p-2 shadow-lift sm:grid-cols-[1.12fr_1fr_auto]">
        <label className="flex h-12 items-center gap-2 rounded-xl px-3 focus-within:bg-muted">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="What service do you need today?"
            placeholder="What service do you need today?"
            className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
          />
        </label>
        <label className="flex h-12 items-center gap-2 rounded-xl px-3 focus-within:bg-muted sm:border-l sm:rounded-l-none">
          <MapPin className="size-5 shrink-0 text-brand" aria-hidden />
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            aria-label="Enter your area or PIN code"
            placeholder="Enter your area or PIN code"
            className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
          />
        </label>
        <Button type="submit" variant="brand" size="xl" className="px-5">
          Search
        </Button>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </form>
  );
}

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface">
        <div className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-brand/10 blur-3xl" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1.2fr_0.9fr] lg:py-24">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-card">
              <span className="size-2 rounded-full bg-brand" aria-hidden /> Trusted help for every corner of your home
            </p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] text-primary sm:text-6xl">
              Home Repairs <span className="text-brand">Made Simple.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Find trusted professionals for every home repair. Book skilled experts near you in just a few
              clicks.
            </p>
            <HeroSearch />
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">Popular:</span>
              {popularSearches.map((term) => (
                <Link
                  key={term}
                  to="/services"
                  search={{ q: term }}
                  className="rounded-full border bg-card px-3 py-1 font-medium text-primary transition-colors hover:border-brand hover:text-brand"
                >
                  {term}
                </Link>
              ))}
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-primary">
              <ShieldCheck className="size-5 text-brand" aria-hidden />
              Reliable Professionals <span className="text-border">|</span> Easy Booking{" "}
              <span className="text-border">|</span> Transparent Pricing
            </p>
          </div>

          <div className="relative">
            <img
              src={heroImage}
              alt="A FIXORA home service professional with his toolbox in a modern apartment"
              fetchPriority="high"
              width={1280}
              height={1024}
              className="aspect-[5/4] w-full rounded-3xl object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border bg-card p-3 pr-5 shadow-lift sm:left-8">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-soft">
                <Star className="size-5 fill-star text-star" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-primary">Rated by customers</p>
                <p className="text-xs text-muted-foreground">Reviews on every profile</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Service categories" title="Whatever needs fixing, we've got it covered">
            Eight categories and {categories.reduce((n, c) => n + c.services.length, 0)} services, each with clear
            starting prices.
          </SectionHeading>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading align="left" eyebrow="Popular services" title="Most booked this month" />
            <Button variant="outline" asChild>
              <Link to="/services">
                View all services <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularServices.map((s) => (
              <ServiceCard key={s.categorySlug + s.slug} service={s} />
            ))}
          </div>
          <IllustrativeNote className="mt-6" />
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="Booked in four simple steps" />
          <div className="mt-12">
            <HowItWorksSteps />
          </div>
        </div>
      </section>

      <TrustSafety />

      <section className="py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading align="left" eyebrow="Professionals" title="Meet experts near you">
              Sample profiles created for this demo.
            </SectionHeading>
            <Button variant="outline" asChild>
              <Link to="/professionals">
                View all professionals <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals.slice(0, 3).map((p) => (
              <ProCard key={p.id} pro={p} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <ProCta />
    </>
  );
}
