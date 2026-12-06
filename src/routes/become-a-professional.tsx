import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, FileText, ImagePlus } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Field, useFields } from "@/components/site/form";
import { proBenefits } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/data/catalog";
import { seo } from "@/lib/seo";
import { applicationSchema, fieldErrors } from "@/lib/validation";

export const Route = createFileRoute("/become-a-professional")({
  head: () => ({
    meta: seo("Become a Professional", "Turn your skills into income. Register as a plumber, electrician, technician, carpenter, painter or cleaner on FIXORA."),
  }),
  component: BecomePro,
});

const empty = { name: "", mobile: "", email: "", city: "", category: "", experience: "", address: "", skills: "" };

function BecomePro() {
  const f = useFields("ap", empty);
  const [photo, setPhoto] = useState("");
  const [doc, setDoc] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = applicationSchema.safeParse(f.values);
    if (!parsed.success) return f.setErrors(fieldErrors(parsed.error));
    setSubmittedName(parsed.data.name);
    f.reset();
    setPhoto("");
    setDoc("");
  }

  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/25 blur-3xl" aria-hidden />
        <div className="container-page relative py-16 sm:py-20">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">For professionals</p>
          <h1 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">Turn Your Skills Into Income.</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/75">
            Join FIXORA and get booked by customers near you, on a schedule you control.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.5fr]">
        <ul className="space-y-4">
          {proBenefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-card">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-sans text-base font-bold tracking-normal text-primary">{title}</h2>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {submittedName ? (
          <div className="rounded-3xl border bg-card p-10 text-center shadow-card">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
              <CheckCircle2 className="size-9" aria-hidden />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-primary">Application received, {submittedName.split(" ")[0]}!</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Thank you for your interest. This is a demo, so your application has not been sent to a real
              review team.
            </p>
            <Button className="mt-6" variant="outline" onClick={() => setSubmittedName("")}>
              Submit another application
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8">
            <h2 className="text-2xl font-bold text-primary sm:col-span-2">Register as a professional</h2>
            <Field id="ap-name" label="Full Name" error={f.errors["name"]}>
              <Input className="h-11" autoComplete="name" {...f.bind("name")} />
            </Field>
            <Field id="ap-mobile" label="Mobile Number" error={f.errors["mobile"]}>
              <Input className="h-11" inputMode="numeric" placeholder="98765 43210" {...f.bind("mobile")} />
            </Field>
            <Field id="ap-email" label="Email" error={f.errors["email"]}>
              <Input className="h-11" type="email" autoComplete="email" {...f.bind("email")} />
            </Field>
            <Field id="ap-city" label="City" error={f.errors["city"]}>
              <Input className="h-11" placeholder="e.g. Pune" {...f.bind("city")} />
            </Field>
            <Field id="ap-category" label="Service Category" error={f.errors["category"]}>
              <Select value={f.values.category} onValueChange={(v) => f.setValue("category", v)}>
                <SelectTrigger id="ap-category" className="h-11 w-full">
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.slug} value={c.slug}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id="ap-experience" label="Years of Experience" error={f.errors["experience"]}>
              <Input className="h-11" inputMode="numeric" maxLength={2} {...f.bind("experience")} />
            </Field>
            <Field id="ap-address" label="Address" error={f.errors["address"]} className="sm:col-span-2">
              <Textarea rows={2} {...f.bind("address")} />
            </Field>
            <Field id="ap-skills" label="Skills and description" error={f.errors["skills"]} className="sm:col-span-2">
              <Textarea rows={4} placeholder="What kind of jobs do you take on? Any certifications or specialities?" {...f.bind("skills")} />
            </Field>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground hover:border-brand focus-within:border-brand">
              <ImagePlus className="size-5 shrink-0 text-brand" aria-hidden />
              <span className="min-w-0 truncate">{photo || "Profile photo upload"}</span>
              <input type="file" accept="image/*" className="sr-only" aria-label="Profile photo upload" onChange={(e) => setPhoto(e.target.files?.[0]?.name ?? "")} />
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground hover:border-brand focus-within:border-brand">
              <FileText className="size-5 shrink-0 text-brand" aria-hidden />
              <span className="min-w-0 truncate">{doc || "ID / document upload (placeholder)"}</span>
              <input type="file" className="sr-only" aria-label="ID or document upload" onChange={(e) => setDoc(e.target.files?.[0]?.name ?? "")} />
            </label>
            <p className="text-xs text-muted-foreground sm:col-span-2">Files stay on your device in this demo and are not uploaded anywhere.</p>
            <Button type="submit" variant="brand" size="xl" className="sm:col-span-2">
              Submit Application
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
