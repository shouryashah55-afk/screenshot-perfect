import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { IllustrativeNote, ProCard, SectionHeading } from "@/components/site/bits";
import { ServiceRow } from "@/components/site/sections";
import { MissingPage, RouteError } from "@/components/site/states";
import { getCategory } from "@/data/catalog";
import { professionals } from "@/data/professionals";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { name: category.name, description: category.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.name} Services`, loaderData.description)
      : [...seo("Service not found", "This service category does not exist."), { name: "robots", content: "noindex" }],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <MissingPage what="category" />,
  component: CategoryPage,
});

function CategoryPage() {
  const { category: slug } = Route.useParams();
  const category = getCategory(slug);
  if (!category) return <MissingPage what="category" />;
  const Icon = category.icon;
  const pros = professionals.filter((p) => p.categorySlug === category.slug);

  return (
    <>
      <section className="bg-surface">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-brand">Home</Link>
              <ChevronRight className="size-4" aria-hidden />
              <Link to="/services" className="hover:text-brand">All Services</Link>
              <ChevronRight className="size-4" aria-hidden />
              <span className="font-medium text-primary">{category.name}</span>
            </nav>
            <span className="mt-6 grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Icon className="size-6" aria-hidden />
            </span>
            <h1 className="mt-5 text-4xl font-extrabold text-primary sm:text-5xl">{category.name}</h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">{category.description}</p>
          </div>
          <img
            src={category.image}
            alt={`${category.name} professional at work`}
            fetchPriority="high"
            width={960}
            height={720}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
          />
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="text-2xl font-bold text-primary">{category.services.length} services in {category.name}</h2>
        <ul className="mt-6 grid gap-3 lg:grid-cols-2">
          {category.services.map((s) => (
            <ServiceRow key={s.slug} service={s} />
          ))}
        </ul>
        <IllustrativeNote className="mt-5" />
      </section>

      {pros.length > 0 ? (
        <section className="bg-surface py-14">
          <div className="container-page">
            <SectionHeading align="left" title={`${category.name} professionals`}>
              Sample profiles created for this demo.
            </SectionHeading>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pros.map((p) => (
                <ProCard key={p.id} pro={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
