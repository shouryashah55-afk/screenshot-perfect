import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-2xl font-bold text-primary">This page didn't load</h1>
      <p className="mt-2 text-muted-foreground">Something went wrong. Please try again.</p>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function MissingPage({ what }: { what: string }) {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-bold text-primary">We couldn't find that {what}</h1>
      <p className="mt-2 text-muted-foreground">It may have been moved or the link is incorrect.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button variant="brand" asChild>
          <Link to="/services">Browse all services</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
