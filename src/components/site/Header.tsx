import { Link, useNavigate } from "@tanstack/react-router";
import { CalendarCheck, ChevronDown, LogOut, MapPin, Menu, User } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cities } from "@/data/catalog";
import { locationStore, useStore, userStore } from "@/lib/store";

import { Logo } from "./Logo";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "All Services" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/become-a-professional", label: "Become a Professional" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

function LocationSelector() {
  const location = useStore(locationStore);
  const options = cities.includes(location) ? cities : [location, ...cities];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-1.5 px-2.5" aria-label={`Location: ${location}. Change location`}>
          <MapPin className="text-brand" aria-hidden />
          <span className="max-w-28 truncate">{location}</span>
          <ChevronDown className="text-muted-foreground" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Choose your city</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={location} onValueChange={(v) => locationStore.set(v)}>
          {options.map((city) => (
            <DropdownMenuRadioItem key={city} value={city}>
              {city}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AccountButton({ onNavigate }: { onNavigate?: () => void }) {
  const user = useStore(userStore);
  const navigate = useNavigate();
  if (!user) {
    return (
      <Button variant="outline" asChild>
        <Link to="/login" {...(onNavigate ? { onClick: onNavigate } : {})}>
          Login / Sign Up
        </Link>
      </Button>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <User aria-hidden />
          <span className="max-w-24 truncate">{user.name.split(" ")[0]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/bookings" {...(onNavigate ? { onClick: onNavigate } : {})}>
            <CalendarCheck aria-hidden /> My Bookings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            userStore.set(null);
            onNavigate?.();
            void navigate({ to: "/" });
          }}
        >
          <LogOut aria-hidden /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link to="/" aria-label="FIXORA home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LocationSelector />
          </div>
          <div className="hidden md:block">
            <AccountButton />
          </div>
          <Button variant="brand" asChild className="hidden sm:inline-flex">
            <Link to="/services">Book a Service</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86vw] max-w-sm flex-col gap-0 p-0">
              <SheetHeader className="border-b p-5 text-left">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={close}
                    activeOptions={{ exact: item.to === "/" }}
                    className="rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted data-[status=active]:bg-brand-soft data-[status=active]:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/bookings"
                  onClick={close}
                  className="rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted data-[status=active]:bg-brand-soft"
                >
                  My Bookings
                </Link>
              </nav>
              <div className="flex flex-col gap-3 border-t p-4">
                <div className="flex items-center justify-between gap-2">
                  <LocationSelector />
                  <AccountButton onNavigate={close} />
                </div>
                <Button variant="brand" size="xl" asChild>
                  <Link to="/services" onClick={close}>
                    Book a Service
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
