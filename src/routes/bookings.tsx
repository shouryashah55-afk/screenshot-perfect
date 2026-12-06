import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CalendarX, Clock, MapPin } from "lucide-react";

import { PageHero } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { bookingsStore, formatDate, inr, useStore, type Booking } from "@/lib/store";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bookings")({
  head: () => ({
    meta: [...seo("My Bookings", "See your upcoming and past FIXORA bookings."), { name: "robots", content: "noindex" }],
  }),
  component: BookingsPage,
});

const sampleHistory = [
  { id: "FX-SAMPLE1", serviceName: "AC General Service", date: "2026-10-18", slot: "10:00 – 12:00", price: 499, address: "B-402, Sample Heights, Andheri West, Mumbai, 400053" },
  { id: "FX-SAMPLE2", serviceName: "Tap and Faucet Repair", date: "2026-09-02", slot: "16:00 – 18:00", price: 149, address: "B-402, Sample Heights, Andheri West, Mumbai, 400053" },
];

function Meta({ date, slot, address }: { date: string; slot: string; address: string }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
      <li className="flex gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0" aria-hidden />{formatDate(date)}</li>
      <li className="flex gap-2"><Clock className="mt-0.5 size-4 shrink-0" aria-hidden />{slot}</li>
      <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /><span className="min-w-0">{address}</span></li>
    </ul>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const cancelled = booking.status === "Cancelled";
  return (
    <li className="rounded-2xl border bg-card p-5 shadow-card" data-testid="booking-card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-muted-foreground">{booking.id}</p>
          <h3 className="truncate text-lg font-bold text-primary">{booking.serviceName}</h3>
          {booking.professionalName ? (
            <p className="text-sm text-muted-foreground">Requested professional: {booking.professionalName}</p>
          ) : null}
        </div>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", cancelled ? "bg-muted text-muted-foreground" : "bg-brand-soft text-brand")}>
          {cancelled ? "Cancelled" : "Requested"}
        </span>
      </div>
      <Meta date={booking.date} slot={booking.slot} address={`${booking.address}, ${booking.pin}`} />
      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <p className="text-sm">
          Estimate: <span className="font-bold text-primary">{inr(booking.price)} onwards</span>
        </p>
        {cancelled ? null : (
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              bookingsStore.set((prev) => prev.map((b) => (b.id === booking.id ? { ...b, status: "Cancelled" } : b)))
            }
          >
            Cancel booking
          </Button>
        )}
      </div>
    </li>
  );
}

function BookingsPage() {
  const bookings = useStore(bookingsStore);
  return (
    <>
      <PageHero eyebrow="My bookings" title="Your bookings">
        Bookings you make in this demo are saved on this device.
      </PageHero>
      <section className="container-page py-12">
        <h2 className="text-xl font-bold text-primary">Your requests</h2>
        {bookings.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed p-10 text-center">
            <CalendarX className="mx-auto size-10 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-semibold text-primary">You haven't booked anything yet</p>
            <Button variant="brand" asChild className="mt-4">
              <Link to="/services">Book a Service</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {bookings.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </ul>
        )}

        <h2 className="mt-12 text-xl font-bold text-primary">Past bookings</h2>
        <p className="text-sm text-muted-foreground">Sample history shown for this demo.</p>
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {sampleHistory.map((b) => (
            <li key={b.id} className="rounded-2xl border bg-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted-foreground">{b.id}</p>
                  <h3 className="truncate text-lg font-bold text-primary">{b.serviceName}</h3>
                </div>
                <span className="shrink-0 rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">Completed (sample)</span>
              </div>
              <Meta date={b.date} slot={b.slot} address={b.address} />
              <p className="mt-4 border-t pt-4 text-sm">
                Paid: <span className="font-bold text-primary">{inr(b.price)}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
