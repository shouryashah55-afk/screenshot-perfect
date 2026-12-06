import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, SearchX } from "lucide-react";

import { IllustrativeNote, PageHero } from "@/components/site/bits";
import { ServiceRow } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { categories, searchServices } from "@/data/catalog";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

type ServicesSearch = { q?: string; category?: string };

export const Route = createFileRoute("/services/")({
  validateSearch: (search: Record<string, unknown>): ServicesSearch => {
    const out: ServicesSearch = {};
    const q = search["q"];
    const category = search["category"];
    if ((typeof q === "string" || typeof q === "number") && String(q)) out.q = String(q);
    if (typeof category === "string" && category) out.category = category;
    return out;
  },
  head: () => ({
    meta: seo(
      "All Services",
      "Browse every FIXORA home service: plumbing, electrical, AC, carpentry, appliance repair, painting, cleaning and more.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";

  const update = (patch: { q?: string; category?: string }) =>
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const merged = { ...prev, ...patch };
        const out: ServicesSearch = {};
        if (merged.q) out.q = merged.q;
        if (merged.category) out.category = merged.category;
        return out;
      },
    });

  const results = searchServices(q, search.category);
  const groups = categories
    .map((c) => ({ category: c, services: results.filter((s) => s.categorySlug === c.slug) }))
    .filter((g) => g.services.length > 0);

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
      active ? "border-primary bg-primary text-primary-foreground" : "bg-card text-primary hover:border-brand",
    );

  return (
    <>
      <PageHero eyebrow="All services" title="Find the right service for your home">
        <label className="mt-6 flex h-13 max-w-xl items-center gap-3 rounded-2xl bg-background px-4 py-3 text-foreground shadow-lift">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          <input
            value={q}
            onChange={(e) => update({ q: e.target.value })}
            aria-label="Search services"
            placeholder="Search services, e.g. AC repair, plumber"
            className="min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
          />
        </label>
      </PageHero>

      <section className="container-page py-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" className={chip(!search.category)} onClick={() => update({ category: "" })}>
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={chip(search.category === c.slug)}
              aria-pressed={search.category === c.slug}
              onClick={() => update({ category: c.slug })}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground" data-testid="result-count">
          {results.length} {results.length === 1 ? "service" : "services"} found
          {q ? ` for “${q}”` : ""}
        </p>

        {groups.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed p-12 text-center">
            <SearchX className="mx-auto size-10 text-muted-foreground" aria-hidden />
            <h2 className="mt-4 text-xl font-bold text-primary">No services match your search</h2>
            <p className="mt-1 text-sm text-muted-foreground">Try a different word or clear the filters.</p>
            <Button className="mt-5" onClick={() => update({ q: "", category: "" })}>
              Clear search
            </Button>
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {groups.map(({ category, services }) => {
              const Icon = category.icon;
              return (
                <div key={category.slug}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-xl font-bold text-primary">{category.name}</h2>
                        <p className="truncate text-sm text-muted-foreground">{category.tagline}</p>
                      </div>
                    </div>
                    <Link
                      to="/services/$category"
                      params={{ category: category.slug }}
                      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand"
                    >
                      View category <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                  <ul className="mt-5 grid gap-3 lg:grid-cols-2">
                    {services.map((s) => (
                      <ServiceRow key={s.slug} service={s} />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
        <IllustrativeNote className="mt-10" />
      </section>
    </>
  );
}
