import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Headset,
  LayoutGrid,
  MapPin,
  MessageSquareText,
  MousePointerClick,
  ReceiptIndianRupee,
  TrendingUp,
  Users,
  Clock,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Service } from "@/data/catalog";
import { testimonials } from "@/data/professionals";
import { inr } from "@/lib/store";

import { Rating, SectionHeading, Stars } from "./bits";
import { useBooking } from "./booking";

export const steps = [
  { icon: LayoutGrid, title: "Choose Your Service", text: "Browse categories or search for exactly what needs fixing." },
  { icon: MapPin, title: "Enter Your Location", text: "Share your address and PIN code so we know where to come." },
  { icon: CalendarClock, title: "Select a Date and Time", text: "Pick the day and two-hour slot that fits your schedule." },
  { icon: CheckCircle2, title: "Confirm Your Booking", text: "Review the estimate and confirm. You get a booking ID instantly." },
];

export function HowItWorksSteps() {
  return (
    <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="pointer-events-none absolute left-[12%] right-[12%] top-9 hidden border-t-2 border-dashed border-border lg:block" aria-hidden />
      {steps.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="relative rounded-2xl border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="font-display text-4xl font-extrabold text-brand/25">0{i + 1}</span>
          </div>
          <h3 className="mt-5 text-lg font-bold text-primary">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export const trustItems = [
  { icon: BadgeCheck, title: "Verified Professional Profiles", text: "Profiles carry a verification badge. In this demo the badge is sample status only." },
  { icon: ReceiptIndianRupee, title: "Transparent Pricing", text: "See a starting price before you book, with no surprises at the door." },
  { icon: MessageSquareText, title: "Customer Reviews", text: "Read ratings and reviews on every service and professional profile." },
  { icon: MousePointerClick, title: "Easy Booking", text: "Book in a few clicks and manage everything from My Bookings." },
  { icon: Headset, title: "Customer Support", text: "Reach our support team from the Contact page whenever you need help." },
];

export function TrustSafety() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">Trust and safety</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Built so you can book with confidence</h2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10">
              <Icon className="size-7 text-brand" aria-hidden />
              <h3 className="mt-4 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Customer stories" title="Loved by homes across India">
          Sample reviews written for this demo.
        </SectionHeading>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <li key={t.name} className="card-hover flex flex-col rounded-2xl border bg-card p-6 shadow-card">
              <Stars rating={t.rating} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">“{t.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.photo} alt={t.name} loading="lazy" width={512} height={512} className="size-11 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-primary">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {t.category} · {t.city}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const proBenefits = [
  { icon: Users, title: "Get more customers", text: "Reach households near you who are actively looking for your skills." },
  { icon: Clock, title: "Flexible working hours", text: "Choose the days and time slots that suit you." },
  { icon: TrendingUp, title: "Grow your income", text: "Fill the gaps in your week with steady, well-described jobs." },
  { icon: Award, title: "Build your professional reputation", text: "Collect ratings and reviews on a profile that works for you." },
];

export function ProCta() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-12 text-primary-foreground sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-brand/30 blur-3xl" aria-hidden />
          <div className="relative max-w-xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">For professionals</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Turn Your Skills Into Income.</h2>
            <p className="mt-3 text-primary-foreground/75">
              Join FIXORA as a plumber, electrician, technician, carpenter, painter or cleaner and get booked by
              customers near you.
            </p>
          </div>
          <Button variant="brand" size="xl" asChild className="relative mt-8 lg:mt-0">
            <Link to="/become-a-professional">Become a Professional</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ServiceRow({ service }: { service: Service }) {
  const { openBooking } = useBooking();
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl border bg-card p-4 transition-shadow hover:shadow-card">
      <div className="min-w-0">
        <Link
          to="/services/$category/$service"
          params={{ category: service.categorySlug, service: service.slug }}
          className="font-semibold text-primary hover:text-brand"
        >
          {service.name}
        </Link>
        <p className="mt-0.5 truncate text-sm text-muted-foreground">{service.blurb}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Rating rating={service.rating} reviews={service.reviews} />
          <span className="text-sm font-bold text-primary">from {inr(service.price)}</span>
        </div>
      </div>
      <Button
        variant="brand"
        size="sm"
        className="h-9"
        onClick={() => openBooking({ categorySlug: service.categorySlug, serviceSlug: service.slug })}
        aria-label={`Book Now: ${service.name}`}
      >
        Book Now
      </Button>
    </li>
  );
}
