import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/bits";
import { HowItWorksSteps, ProCta, TrustSafety } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: seo("How It Works", "Book a home service with FIXORA in four steps: choose a service, enter your location, pick a date and time, and confirm."),
  }),
  component: () => (
    <>
      <PageHero eyebrow="How it works" title="From problem to booked in four steps">
        No phone calls and no haggling. Choose what you need and when you need it.
      </PageHero>
      <section className="container-page py-16">
        <HowItWorksSteps />
        <div className="mt-12 text-center">
          <Button variant="brand" size="xl" asChild>
            <Link to="/services">Book a Service</Link>
          </Button>
        </div>
      </section>
      <TrustSafety />
      <ProCta />
    </>
  ),
});
