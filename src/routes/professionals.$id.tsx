import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Briefcase, ChevronRight, Clock, MapPin } from "lucide-react";

import { Availability, IllustrativeNote, Rating, Stars, VerifiedBadge } from "@/components/site/bits";
import { useBooking } from "@/components/site/booking";
import { MissingPage, RouteError } from "@/components/site/states";
import { Button } from "@/components/ui/button";
import { getCategory, timeSlots } from "@/data/catalog";
import { getProfessional } from "@/data/professionals";
import { inr } from "@/lib/store";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professionals/$id")({
  loader: ({ params }) => {
    const pro = getProfessional(params.id);
    if (!pro) throw notFound();
    return { name: pro.name, specialization: pro.specialization };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.name}, ${loaderData.specialization}`, `View ${loaderData.name}'s experience, reviews, charges and available slots on FIXORA.`)
      : [...seo("Professional not found", "This profile does not exist."), { name: "robots", content: "noindex" }],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <MissingPage what="professional" />,
  component: ProfilePage,
});

function ProfilePage() {
  const { id } = Route.useParams();
  const { openBooking } = useBooking();
  const pro = getProfessional(id);
  if (!pro) return <MissingPage what="professional" />;
  const category = getCategory(pro.categorySlug);
  const services = category?.services ?? [];
  const gallery = Array.from(new Set([...(category ? [category.image] : []), ...services.map((s) => s.image)]));
  const book = () => openBooking({ categorySlug: pro.categorySlug, professional: pro });

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/professionals" className="hover:text-brand">Professionals</Link>
        <ChevronRight className="size-4" aria-hidden />
        <span className="font-medium text-primary">{pro.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <section className="flex flex-col gap-6 rounded-3xl border bg-card p-6 shadow-card sm:flex-row">
            <img src={pro.photo} alt={pro.name} width={512} height={512} fetchPriority="high" className="size-32 shrink-0 rounded-3xl object-cover" />
            <div className="min-w-0">
              <h1 className="text-3xl font-extrabold text-primary">{pro.name}</h1>
              <p className="text-muted-foreground">{pro.specialization}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {pro.verified ? <VerifiedBadge /> : null}
                <Availability available={pro.available} />
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Rating rating={pro.rating} reviews={pro.reviewCount} />
                <span className="flex items-center gap-1.5"><Clock className="size-4 text-muted-foreground" aria-hidden />{pro.experience} years experience</span>
                <span className="flex items-center gap-1.5"><Briefcase className="size-4 text-muted-foreground" aria-hidden />{pro.jobs.toLocaleString("en-IN")} jobs completed</span>
                <span className="flex items-center gap-1.5"><MapPin className="size-4 text-muted-foreground" aria-hidden />{pro.area}</span>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">About</h2>
            <p className="mt-3 text-muted-foreground">{pro.about}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">Skills and services</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {pro.skills.map((s) => (
                <li key={s} className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground">{s}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">Work gallery</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sample photos for this demo.</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {gallery.map((src) => (
                <img key={src} src={src} alt={`${pro.specialization} sample work`} loading="lazy" width={960} height={720} className="aspect-[4/3] w-full rounded-2xl object-cover" />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">Service charges</h2>
            <dl className="mt-4 divide-y rounded-2xl border bg-card text-sm">
              <div className="flex justify-between px-4 py-3">
                <dt>Visit charge</dt>
                <dd className="font-bold text-primary">{inr(pro.visitCharge)}</dd>
              </div>
              {services.slice(0, 5).map((s) => (
                <div key={s.slug} className="flex justify-between gap-4 px-4 py-3">
                  <dt>{s.name}</dt>
                  <dd className="shrink-0 font-bold text-primary">from {inr(s.price)}</dd>
                </div>
              ))}
            </dl>
            <IllustrativeNote className="mt-3" />
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">Customer reviews</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sample reviews for this demo.</p>
            <ul className="mt-4 space-y-4">
              {pro.reviews.map((r) => (
                <li key={r.name} className="rounded-2xl border bg-card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-primary">{r.name}</p>
                    <span className="text-xs text-muted-foreground">{r.when}</span>
                  </div>
                  <Stars rating={r.rating} className="mt-1" />
                  <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="h-fit rounded-3xl border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <p className="text-sm text-muted-foreground">Estimated visit charge</p>
          <p className="text-4xl font-extrabold text-primary">{inr(pro.visitCharge)}</p>
          <h2 className="mt-6 text-sm font-bold text-primary">Available time slots</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {timeSlots.map((s) => {
              const open = pro.slots.includes(s);
              return (
                <li key={s} className={cn("rounded-lg border px-2 py-2 text-center text-sm", open ? "border-success/40 bg-success-soft font-medium text-success" : "text-muted-foreground line-through opacity-60")}>
                  {s}
                </li>
              );
            })}
          </ul>
          <Button variant="brand" size="xl" className="mt-6 w-full" onClick={book}>
            Book Now
          </Button>
        </aside>
      </div>
    </div>
  );
}
