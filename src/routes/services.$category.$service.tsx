import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";

import { IllustrativeNote, ProCard, Rating } from "@/components/site/bits";
import { useBooking } from "@/components/site/booking";
import { ServiceRow } from "@/components/site/sections";
import { MissingPage, RouteError } from "@/components/site/states";
import { Button } from "@/components/ui/button";
import { getCategory, getService } from "@/data/catalog";
import { professionals } from "@/data/professionals";
import { inr } from "@/lib/store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$category/$service")({
  loader: ({ params }) => {
    const service = getService(params.category, params.service);
    if (!service) throw notFound();
    return { name: service.name, blurb: service.blurb };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(loaderData.name, `${loaderData.blurb} Book ${loaderData.name} with FIXORA.`)
      : [...seo("Service not found", "This service does not exist."), { name: "robots", content: "noindex" }],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <MissingPage what="service" />,
  component: ServicePage,
});

const included = [
  "Inspection and diagnosis of the problem",
  "Standard labour for the job described",
  "Basic tools and equipment brought by the professional",
  "Clean-up of the work area after the job",
];

function ServicePage() {
  const params = Route.useParams();
  const { openBooking } = useBooking();
  const category = getCategory(params.category);
  const service = getService(params.category, params.service);
  if (!category || !service) return <MissingPage what="service" />;
  const pros = professionals.filter((p) => p.categorySlug === category.slug);
  const related = category.services.filter((s) => s.slug !== service.slug).slice(0, 4);
  const book = () => openBooking({ categorySlug: category.slug, serviceSlug: service.slug });

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/services" className="hover:text-brand">All Services</Link>
        <ChevronRight className="size-4" aria-hidden />
        <Link to="/services/$category" params={{ category: category.slug }} className="hover:text-brand">
          {category.name}
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <span className="font-medium text-primary">{service.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <img
            src={service.image}
            alt={service.name}
            fetchPriority="high"
            width={960}
            height={720}
            className="aspect-[16/10] w-full rounded-3xl object-cover shadow-card"
          />
          <h1 className="mt-8 text-4xl font-extrabold text-primary">{service.name}</h1>
          <div className="mt-2">
            <Rating rating={service.rating} reviews={service.reviews} />
          </div>
          <p className="mt-4 text-lg text-muted-foreground">{service.blurb}</p>

          <h2 className="mt-10 text-xl font-bold text-primary">What's included</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {included.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Spare parts and materials, if needed, are quoted separately before any work begins.
          </p>
        </div>

        <aside className="h-fit rounded-3xl border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <p className="text-sm text-muted-foreground">Starting price</p>
          <p className="text-4xl font-extrabold text-primary">{inr(service.price)}</p>
          <IllustrativeNote className="mt-2" />
          <Button variant="brand" size="xl" className="mt-6 w-full" onClick={book}>
            Book Now
          </Button>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />Pick your own date and two-hour slot</li>
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />No payment needed to book</li>
          </ul>
        </aside>
      </div>

      {pros.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-primary">Professionals for this service</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pros.map((p) => (
              <ProCard key={p.id} pro={p} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-primary">More in {category.name}</h2>
        <ul className="mt-6 grid gap-3 lg:grid-cols-2">
          {related.map((s) => (
            <ServiceRow key={s.slug} service={s} />
          ))}
        </ul>
      </section>
    </div>
  );
}
