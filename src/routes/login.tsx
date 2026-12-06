import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { Field, useFields } from "@/components/site/form";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { userStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { fieldErrors, loginSchema, normalizeMobile, signupSchema } from "@/lib/validation";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: seo("Login or Sign Up", "Sign in to FIXORA to book services faster and see your booking history.") }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const login = useFields("li", { email: "", password: "" });
  const signup = useFields("su", { name: "", mobile: "", email: "", password: "" });

  const finish = (name: string, email: string, mobile: string) => {
    userStore.set({ name, email, mobile });
    toast.success(`Welcome, ${name.split(" ")[0]}!`);
    void navigate({ to: "/bookings" });
  };

  function onLogin(e: FormEvent) {
    e.preventDefault();
    const parsed = loginSchema.safeParse(login.values);
    if (!parsed.success) return login.setErrors(fieldErrors(parsed.error));
    const handle = parsed.data.email.split("@")[0] ?? "Guest";
    finish(handle.charAt(0).toUpperCase() + handle.slice(1), parsed.data.email, "");
  }

  function onSignup(e: FormEvent) {
    e.preventDefault();
    const parsed = signupSchema.safeParse(signup.values);
    if (!parsed.success) return signup.setErrors(fieldErrors(parsed.error));
    finish(parsed.data.name, parsed.data.email, normalizeMobile(parsed.data.mobile));
  }

  return (
    <section className="bg-surface py-16">
      <div className="container-page">
        <div className="mx-auto max-w-md rounded-3xl border bg-card p-6 shadow-lift sm:p-8">
          <Logo />
          <h1 className="mt-6 text-3xl font-extrabold text-primary">Welcome to FIXORA</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage your bookings.</p>
          <Tabs defaultValue="login" className="mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={onLogin} noValidate className="mt-4 grid gap-4">
                <Field id="li-email" label="Email" error={login.errors["email"]}>
                  <Input className="h-11" type="email" autoComplete="email" {...login.bind("email")} />
                </Field>
                <Field id="li-password" label="Password" error={login.errors["password"]}>
                  <Input className="h-11" type="password" autoComplete="current-password" {...login.bind("password")} />
                </Field>
                <Button type="submit" variant="brand" size="xl">
                  Login
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="signup">
              <form onSubmit={onSignup} noValidate className="mt-4 grid gap-4">
                <Field id="su-name" label="Full name" error={signup.errors["name"]}>
                  <Input className="h-11" autoComplete="name" {...signup.bind("name")} />
                </Field>
                <Field id="su-mobile" label="Mobile number" error={signup.errors["mobile"]}>
                  <Input className="h-11" inputMode="numeric" placeholder="98765 43210" {...signup.bind("mobile")} />
                </Field>
                <Field id="su-email" label="Email" error={signup.errors["email"]}>
                  <Input className="h-11" type="email" autoComplete="email" {...signup.bind("email")} />
                </Field>
                <Field id="su-password" label="Password" error={signup.errors["password"]}>
                  <Input className="h-11" type="password" autoComplete="new-password" {...signup.bind("password")} />
                </Field>
                <Button type="submit" variant="brand" size="xl">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          <p className="mt-6 rounded-xl bg-brand-soft p-3 text-xs text-foreground">
            Demo sign-in: no real account is created and your password is never saved. Your name is remembered
            on this device only.
          </p>
        </div>
      </div>
    </section>
  );
}
