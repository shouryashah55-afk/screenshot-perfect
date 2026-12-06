import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, User } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { PageHero } from "@/components/site/bits";
import { Field, useFields } from "@/components/site/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { seo } from "@/lib/seo";
import { contactSchema, fieldErrors } from "@/lib/validation";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: seo("Contact Us", "Get in touch with the FIXORA team for booking help, feedback or partnership questions.") }),
  component: Contact,
});

function Contact() {
  const f = useFields("ct", { name: "", email: "", mobile: "", message: "" });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(f.values);
    if (!parsed.success) return f.setErrors(fieldErrors(parsed.error));
    f.reset();
    toast.success("Thanks! Your message was noted.", {
      description: "This is a demo form, so nothing has been sent to a real inbox.",
    });
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help">
        Questions about a booking or joining as a professional? Send us a note.
      </PageHero>
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-4">
          {[
            { icon: User, title: "Contact person", text: "Shourya Shah" },
            { icon: Phone, title: "Call us", text: "+91 00000 00000" },
            { icon: Mail, title: "Email", text: "hello@fixora.example" },
            { icon: MapPin, title: "Office", text: "2nd Floor, Sample Business Park, Andheri East, Mumbai 400069" },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-card">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-bold text-primary">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
          <li className="text-xs text-muted-foreground">The phone number, email and office address are placeholders.</li>
        </ul>

        <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8">
          <Field id="ct-name" label="Full name" error={f.errors["name"]}>
            <Input className="h-11" autoComplete="name" {...f.bind("name")} />
          </Field>
          <Field id="ct-mobile" label="Mobile number" error={f.errors["mobile"]}>
            <Input className="h-11" inputMode="numeric" placeholder="98765 43210" {...f.bind("mobile")} />
          </Field>
          <Field id="ct-email" label="Email" error={f.errors["email"]} className="sm:col-span-2">
            <Input className="h-11" type="email" autoComplete="email" {...f.bind("email")} />
          </Field>
          <Field id="ct-message" label="Message" error={f.errors["message"]} className="sm:col-span-2">
            <Textarea rows={5} {...f.bind("message")} />
          </Field>
          <Button type="submit" variant="brand" size="xl" className="sm:col-span-2">
            Send Message
          </Button>
        </form>
      </section>
    </>
  );
}
