import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/bits";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: seo("FAQ", "Answers to common questions about booking home services on FIXORA.") }),
  component: Faq,
});

const faqs = [
  ["How do I book a service?", "Choose a service, tap Book Now, fill in your address, pick a date and time slot, and confirm. You'll see a booking ID straight away."],
  ["Are the prices final?", "No. Prices on this demo are illustrative sample prices, not verified market rates. A final quote would depend on inspection."],
  ["Do I need to pay online?", "No payment is taken in this version. There is no payment gateway connected."],
  ["Has a professional been assigned to my booking?", "Not in this demo. Bookings are saved on your device as requests and no real professional is assigned."],
  ["What does the Verified badge mean?", "It is a demo status shown on sample profiles. No real-world verification has been carried out."],
  ["Can I cancel a booking?", "Yes. Open My Bookings and choose Cancel booking on the request you want to cancel."],
  ["How do I join as a professional?", "Open Become a Professional and fill in the registration form with your skills and experience."],
];

function Faq() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />
      <section className="container-page max-w-3xl py-14">
        <Accordion type="single" collapsible className="rounded-2xl border bg-card px-5 shadow-card">
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q ?? ""}>
              <AccordionTrigger className="text-left text-base font-semibold text-primary">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
