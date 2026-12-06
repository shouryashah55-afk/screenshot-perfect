import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal, UserX } from "lucide-react";

import { PageHero, ProCard } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { categories } from "@/data/catalog";
import { filterProfessionals, professionals, withFilter, type ProSearch } from "@/data/professionals";
import { seo } from "@/lib/seo";

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

export const Route = createFileRoute("/professionals/")({
  validateSearch: (search: Record<string, unknown>): ProSearch => {
    const out: ProSearch = {};
    const category = search["category"];
    const sort = search["sort"];
    const rating = num(search["rating"]);
    const price = num(search["price"]);
    const exp = num(search["exp"]);
    const distance = num(search["distance"]);
    if (typeof category === "string" && category) out.category = category;
    if (typeof sort === "string" && sort) out.sort = sort;
    if (rating !== undefined) out.rating = rating;
    if (price !== undefined) out.price = price;
    if (exp !== undefined) out.exp = exp;
    if (distance !== undefined) out.distance = distance;
    if (search["available"] === true) out.available = true;
    return out;
  },
  head: () => ({
    meta: seo(
      "Professionals",
      "Compare home service professionals by rating, price, experience, availability and distance, then book in a few clicks.",
    ),
  }),
  component: ProfessionalsPage,
});

const filters: { key: keyof ProSearch; label: string; options: [string, string][] }[] = [
  { key: "category", label: "Service", options: categories.map((c) => [c.slug, c.name]) },
  { key: "rating", label: "Rating", options: [["4.5", "4.5 and above"], ["4.7", "4.7 and above"], ["4.9", "4.9 and above"]] },
  { key: "price", label: "Price", options: [["150", "Up to ₹150"], ["200", "Up to ₹200"], ["250", "Up to ₹250"]] },
  { key: "exp", label: "Experience", options: [["5", "5+ years"], ["8", "8+ years"], ["10", "10+ years"]] },
  { key: "distance", label: "Distance", options: [["2", "Within 2 km"], ["5", "Within 5 km"], ["8", "Within 8 km"]] },
  { key: "sort", label: "Sort by", options: [["rating", "Highest rated"], ["price", "Lowest price"], ["distance", "Nearest"], ["experience", "Most experienced"]] },
];

function ProfessionalsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const setFilter = (key: keyof ProSearch, raw: string) =>
    void navigate({ to: ".", replace: true, search: (prev) => withFilter(prev, key, raw) });
  const results = filterProfessionals(professionals, search);

  return (
    <>
      <PageHero eyebrow="Professionals" title="Compare and book the right expert">
        Sample profiles with demo ratings, charges and availability.
      </PageHero>
      <section className="container-page py-10">
        <div className="rounded-2xl border bg-card p-5 shadow-card">
          <p className="flex items-center gap-2 text-sm font-bold text-primary">
            <SlidersHorizontal className="size-4 text-brand" aria-hidden /> Filters
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {filters.map(({ key, label, options }) => (
              <div key={key}>
                <Label htmlFor={`f-${key}`} className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  {label}
                </Label>
                <Select value={String(search[key] ?? "any")} onValueChange={(v) => setFilter(key, v)}>
                  <SelectTrigger id={`f-${key}`} className="h-10 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">{key === "sort" ? "Recommended" : "Any"}</SelectItem>
                    {options.map(([value, text]) => (
                      <SelectItem key={value} value={value}>
                        {text}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <div className="flex items-center gap-2.5">
              <Switch
                id="f-available"
                checked={search.available === true}
                onCheckedChange={(on) => setFilter("available", on ? "1" : "any")}
              />
              <Label htmlFor="f-available" className="text-sm font-medium">
                Available today only
              </Label>
            </div>
            <Button variant="ghost" onClick={() => void navigate({ to: ".", search: {}, replace: true })}>
              Reset filters
            </Button>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" data-testid="pro-count">
          {results.length} {results.length === 1 ? "professional" : "professionals"} found
        </p>

        {results.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed p-12 text-center">
            <UserX className="mx-auto size-10 text-muted-foreground" aria-hidden />
            <h2 className="mt-4 text-xl font-bold text-primary">No professionals match these filters</h2>
            <p className="mt-1 text-sm text-muted-foreground">Try widening your filters.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProCard key={p.id} pro={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
