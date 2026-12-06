import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/bits";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: seo("Terms and Conditions", "The terms for using the FIXORA demo.") }),
  component: Page,
});

const sections = SECTIONS_terms;

function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" />
      <section className="container-page max-w-3xl space-y-8 py-14">
        <p className="rounded-xl bg-brand-soft p-4 text-sm">
          Placeholder text for the demo. Replace it with your reviewed legal copy before launch.
        </p>
        {sections.map(([heading, body]) => (
          <div key={heading}>
            <h2 className="text-xl font-bold text-primary">{heading}</h2>
            <p className="mt-2 text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
