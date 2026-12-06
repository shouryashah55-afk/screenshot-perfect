import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/bits";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: seo("Privacy Policy", "How FIXORA handles information in this demo.") }),
  component: Page,
});

const sections = SECTIONS_privacy;

function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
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
