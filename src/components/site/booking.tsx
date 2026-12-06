import { Link } from "@tanstack/react-router";
import { format } from "date-fns";
import { CalendarDays, CheckCircle2, ImagePlus, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getCategory, timeSlots } from "@/data/catalog";
import type { Professional } from "@/data/professionals";
import { bookingsStore, formatDate, inr, newBookingId, useStore, userStore, type Booking } from "@/lib/store";
import { cn } from "@/lib/utils";
import { bookingSchema, fieldErrors, normalizeMobile } from "@/lib/validation";

export type BookingTarget = {
  categorySlug: string;
  serviceSlug?: string;
  professional?: Professional;
};

const BookingContext = createContext<{ openBooking: (target: BookingTarget) => void } | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<BookingTarget | null>(null);
  const [openCount, setOpenCount] = useState(0);
  const openBooking = useCallback((next: BookingTarget) => {
    setTarget(next);
    setOpenCount((n) => n + 1);
  }, []);
  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog open={target !== null} onOpenChange={(open) => !open && setTarget(null)}>
        <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto p-0 sm:max-w-2xl">
          {target ? <BookingFlow key={openCount} target={target} onClose={() => setTarget(null)} /> : null}
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function BookingFlow({ target, onClose }: { target: BookingTarget; onClose: () => void }) {
  const category = getCategory(target.categorySlug);
  const pro = target.professional;
  const user = useStore(userStore);

  const [serviceSlug, setServiceSlug] = useState(target.serviceSlug ?? category?.services[0]?.slug ?? "");
  const [values, setValues] = useState({
    name: user?.name ?? "",
    mobile: user?.mobile ?? "",
    address: "",
    pin: "",
    problem: "",
  });
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [dateOpen, setDateOpen] = useState(false);
  const [slot, setSlot] = useState("");
  const [photo, setPhoto] = useState<{ name: string; url: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const service = category?.services.find((s) => s.slug === serviceSlug);
  if (!category || !service) return null;

  const clearError = (key: string) =>
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    clearError(key);
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!service || !category) return;
    const parsed = bookingSchema.safeParse({
      ...values,
      date: date ? format(date, "yyyy-MM-dd") : "",
      slot,
    });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    const booking: Booking = {
      id: newBookingId(),
      serviceName: service.name,
      categoryName: category.name,
      price: service.price,
      professionalName: pro?.name ?? null,
      name: parsed.data.name,
      mobile: normalizeMobile(parsed.data.mobile),
      address: parsed.data.address,
      pin: parsed.data.pin.trim(),
      date: parsed.data.date,
      slot: parsed.data.slot,
      problem: parsed.data.problem,
      photoName: photo?.name ?? null,
      status: "Requested",
      createdAt: new Date().toISOString(),
    };
    bookingsStore.set((prev) => [booking, ...prev]);
    setConfirmed(booking);
  }

  if (confirmed) {
    const rows: [string, string][] = [
      ["Service", confirmed.serviceName],
      ["Date", formatDate(confirmed.date)],
      ["Time slot", confirmed.slot],
      ["Name", confirmed.name],
      ["Mobile", "+91 " + confirmed.mobile],
      ["Address", `${confirmed.address}, ${confirmed.pin}`],
      ["Estimated price", `${inr(confirmed.price)} onwards`],
    ];
    if (confirmed.professionalName) rows.splice(1, 0, ["Requested professional", confirmed.professionalName]);
    return (
      <div className="p-6 sm:p-8">
        <div className="mx-auto grid size-16 animate-rise place-items-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-9" aria-hidden />
        </div>
        <DialogHeader className="mt-4 items-center text-center sm:text-center">
          <DialogTitle className="text-2xl font-bold text-primary">Booking request received</DialogTitle>
          <DialogDescription>
            Your booking ID is{" "}
            <span data-testid="booking-id" className="font-bold text-primary">
              {confirmed.id}
            </span>
          </DialogDescription>
        </DialogHeader>
        <dl className="mt-6 divide-y rounded-2xl border bg-surface text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3 px-4 py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex gap-2 rounded-xl bg-brand-soft p-3 text-xs text-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          This is a demo booking saved on this device. No professional has been assigned and no payment has
          been taken.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button variant="brand" size="xl" className="flex-1" asChild>
            <Link to="/bookings" onClick={onClose}>
              View My Bookings
            </Link>
          </Button>
          <Button variant="outline" size="xl" className="flex-1" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    );
  }

  const invalid = (key: string) =>
    errors[key] ? { "aria-invalid": true as const, "aria-describedby": `bk-${key}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="border-b bg-surface p-6 sm:px-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">Book a service</DialogTitle>
          <DialogDescription>
            {pro ? `With ${pro.name}, ${pro.specialization}. ` : ""}Fill in the details and pick a slot that
            suits you.
          </DialogDescription>
        </DialogHeader>
      </div>

      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:px-8">
        <Field id="bk-service" label="Selected service" error={undefined} className="sm:col-span-2">
          <Select value={serviceSlug} onValueChange={setServiceSlug}>
            <SelectTrigger id="bk-service" className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {category.services.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field id="bk-name" label="Customer name" error={errors["name"]}>
          <Input id="bk-name" className="h-11" autoComplete="name" value={values.name} onChange={set("name")} placeholder="e.g. Aarav Sharma" {...invalid("name")} />
        </Field>
        <Field id="bk-mobile" label="Mobile number" error={errors["mobile"]}>
          <div className="flex">
            <span className="grid h-11 place-items-center rounded-l-md border border-r-0 bg-muted px-3 text-sm text-muted-foreground">
              +91
            </span>
            <Input id="bk-mobile" className="h-11 rounded-l-none" inputMode="numeric" autoComplete="tel-national" maxLength={14} value={values.mobile} onChange={set("mobile")} placeholder="98765 43210" {...invalid("mobile")} />
          </div>
        </Field>
        <Field id="bk-address" label="Full address" error={errors["address"]} className="sm:col-span-2">
          <Textarea id="bk-address" rows={2} autoComplete="street-address" value={values.address} onChange={set("address")} placeholder="Flat / house no., building, street, area, city" {...invalid("address")} />
        </Field>
        <Field id="bk-pin" label="PIN code" error={errors["pin"]}>
          <Input id="bk-pin" className="h-11" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={values.pin} onChange={set("pin")} placeholder="400053" {...invalid("pin")} />
        </Field>
        <Field id="bk-date" label="Preferred date" error={errors["date"]}>
          <Popover open={dateOpen} onOpenChange={setDateOpen}>
            <PopoverTrigger asChild>
              <Button
                id="bk-date"
                type="button"
                variant="outline"
                className={cn("h-11 w-full justify-start font-normal", !date && "text-muted-foreground")}
                {...invalid("date")}
              >
                <CalendarDays aria-hidden />
                {date ? format(date, "EEE, d MMM yyyy") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                {...(date ? { selected: date } : {})}
                onSelect={(d) => {
                  setDate(d);
                  clearError("date");
                  setDateOpen(false);
                }}
                disabled={{ before: today }}
              />
            </PopoverContent>
          </Popover>
        </Field>

        <div className="sm:col-span-2">
          <p id="bk-slot-label" className="mb-1.5 text-sm font-semibold">
            Preferred time slot
          </p>
          <div role="radiogroup" aria-labelledby="bk-slot-label" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {timeSlots.map((s) => {
              const unavailable = pro ? !pro.slots.includes(s) : false;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={slot === s}
                  disabled={unavailable}
                  onClick={() => {
                    setSlot(s);
                    clearError("slot");
                  }}
                  className={cn(
                    "h-11 rounded-lg border text-sm font-medium transition-colors",
                    slot === s
                      ? "border-brand bg-brand-soft text-primary ring-1 ring-brand"
                      : "bg-background hover:border-primary/40",
                    unavailable && "cursor-not-allowed opacity-40 line-through",
                  )}
                >
                  {s}
                </button>
              );
            })}
          </div>
          {errors["slot"] ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
              {errors["slot"]}
            </p>
          ) : null}
        </div>

        <Field id="bk-problem" label="Problem description" error={errors["problem"]} className="sm:col-span-2">
          <Textarea id="bk-problem" rows={3} value={values.problem} onChange={set("problem")} placeholder="Tell us what's wrong so the professional can come prepared" {...invalid("problem")} />
        </Field>

        <div className="sm:col-span-2">
          <p className="mb-1.5 text-sm font-semibold">
            Photo of the issue <span className="font-normal text-muted-foreground">(optional)</span>
          </p>
          {photo ? (
            <div className="flex items-center gap-3 rounded-xl border p-3">
              <img src={photo.url} alt="Uploaded issue" className="size-14 rounded-lg object-cover" />
              <p className="min-w-0 flex-1 truncate text-sm">{photo.name}</p>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove photo"
                onClick={() => {
                  URL.revokeObjectURL(photo.url);
                  setPhoto(null);
                }}
              >
                <X />
              </Button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground transition-colors hover:border-brand hover:bg-brand-soft/50 focus-within:border-brand">
              <ImagePlus className="size-5 shrink-0 text-brand" aria-hidden />
              <span>Add a photo to help explain the problem</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Upload a photo of the issue"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPhoto({ name: file.name, url: URL.createObjectURL(file) });
                }}
              />
            </label>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 flex flex-col gap-4 border-t bg-background p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-xs text-muted-foreground">Estimated service price</p>
          <p className="text-2xl font-bold text-primary">
            {inr(service.price)} <span className="text-sm font-medium text-muted-foreground">onwards</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Illustrative sample price{pro ? `, plus visit charge ${inr(pro.visitCharge)}` : ""}. Pay after the
            job.
          </p>
        </div>
        <Button type="submit" variant="brand" size="xl">
          Confirm Booking
        </Button>
      </div>
    </form>
  );
}
