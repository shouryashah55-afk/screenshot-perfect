import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Briefcase, Clock, MapPin, Star } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { Category, Service } from "@/data/catalog";
import type { Professional } from "@/data/professionals";
import { inr } from "@/lib/store";
import { cn } from "@/lib/utils";

import { useBooking } from "./booking";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn("size-4", n <= Math.round(rating) ? "fill-star text-star" : "fill-muted text-border")}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="size-4 fill-star text-star" aria-hidden />
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span className="text-muted-foreground">({reviews.toLocaleString("en-IN")} reviews)</span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-bold text-primary sm:text-4xl">{title}</h2>
      {children ? <p className="mt-4 text-base text-muted-foreground sm:text-lg">{children}</p> : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand/25 blur-3xl" aria-hidden />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow ? (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">{title}</h1>
        {children ? <div className="mt-4 max-w-2xl text-base text-primary-foreground/75 sm:text-lg">{children}</div> : null}
      </div>
    </section>
  );
}

export function IllustrativeNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      Prices shown are illustrative sample prices for this demo, not verified market rates.
    </p>
  );
}

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;
  return (
    <Link
      to="/services/$category"
      params={{ category: category.slug }}
      className="group card-hover flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={category.image}
          alt={`${category.name} professional at work`}
          loading="lazy"
          width={1024}
          height={768}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-background text-primary shadow-card">
          <Icon className="size-5" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-primary">{category.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{category.tagline}</p>
        <p className="mt-3 text-xs text-muted-foreground">{category.services.length} services</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
          Explore Services
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const { openBooking } = useBooking();
  return (
    <article className="group card-hover flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
      <Link
        to="/services/$category/$service"
        params={{ category: service.categorySlug, service: service.slug }}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          width={1024}
          height={768}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-primary">
          {service.categoryName}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-primary">
          <Link
            to="/services/$category/$service"
            params={{ category: service.categorySlug, service: service.slug }}
            className="hover:text-brand"
          >
            {service.name}
          </Link>
        </h3>
        <div className="mt-1.5">
          <Rating rating={service.rating} reviews={service.reviews} />
        </div>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{service.blurb}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Starts at</p>
            <p className="text-lg font-bold text-primary">{inr(service.price)}</p>
          </div>
          <Button
            variant="brand"
            onClick={() => openBooking({ categorySlug: service.categorySlug, serviceSlug: service.slug })}
            aria-label={`Book Now: ${service.name}`}
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}

export function VerifiedBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success"
      title="Demo status only. No real-world verification has been carried out."
    >
      <BadgeCheck className="size-3.5" aria-hidden />
      Verified (demo)
    </span>
  );
}

export function Availability({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        available ? "bg-success-soft text-success" : "bg-muted text-muted-foreground",
      )}
    >
      <span className={cn("size-1.5 rounded-full", available ? "bg-success" : "bg-muted-foreground")} aria-hidden />
      {available ? "Available today" : "Busy today"}
    </span>
  );
}

export function ProCard({ pro }: { pro: Professional }) {
  const { openBooking } = useBooking();
  return (
    <article className="card-hover flex flex-col rounded-2xl border bg-card p-5 shadow-card">
      <div className="flex gap-4">
        <img
          src={pro.photo}
          alt={pro.name}
          loading="lazy"
          width={512}
          height={512}
          className="size-20 shrink-0 rounded-2xl object-cover"
        />
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-primary">{pro.name}</h3>
          <p className="truncate text-sm text-muted-foreground">{pro.specialization}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pro.verified ? <VerifiedBadge /> : null}
            <Availability available={pro.available} />
          </div>
        </div>
      </div>
      <dl className="mt-5 grid flex-1 grid-cols-2 content-start gap-x-4 gap-y-3 text-sm">
        <div className="flex items-center gap-2">
          <Star className="size-4 shrink-0 fill-star text-star" aria-hidden />
          <span>
            <span className="font-semibold">{pro.rating.toFixed(1)}</span>{" "}
            <span className="text-muted-foreground">({pro.reviewCount})</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          {pro.experience} yrs experience
        </div>
        <div className="flex items-center gap-2">
          <Briefcase className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          {pro.jobs.toLocaleString("en-IN")} jobs done
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          {pro.distanceKm.toFixed(1)} km away
        </div>
      </dl>
      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <div>
          <p className="text-xs text-muted-foreground">Visit charge (est.)</p>
          <p className="text-lg font-bold text-primary">{inr(pro.visitCharge)}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/professionals/$id" params={{ id: pro.id }} aria-label={`View Profile: ${pro.name}`}>
              View Profile
            </Link>
          </Button>
          <Button
            variant="brand"
            onClick={() => openBooking({ categorySlug: pro.categorySlug, professional: pro })}
            aria-label={`Book Now: ${pro.name}`}
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}

export function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}
