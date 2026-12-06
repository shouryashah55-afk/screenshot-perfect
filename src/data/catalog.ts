import {
  Droplets,
  Hammer,
  PaintRoller,
  Snowflake,
  Sparkles,
  WashingMachine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import catAc from "@/assets/cat-ac.jpg";
import catAppliance from "@/assets/cat-appliance.jpg";
import catCarpentry from "@/assets/cat-carpentry.jpg";
import catCleaning from "@/assets/cat-cleaning.jpg";
import catElectrical from "@/assets/cat-electrical.jpg";
import catOther from "@/assets/cat-other.jpg";
import catPainting from "@/assets/cat-painting.jpg";
import catPlumbing from "@/assets/cat-plumbing.jpg";
import svcAc from "@/assets/svc-ac-service.jpg";
import svcFan from "@/assets/svc-fan.jpg";
import svcLock from "@/assets/svc-lock.jpg";
import svcPainting from "@/assets/svc-home-painting.jpg";
import svcPest from "@/assets/svc-pest.jpg";
import svcSofa from "@/assets/svc-sofa.jpg";
import svcTap from "@/assets/svc-tap.jpg";
import svcWashing from "@/assets/svc-washing-machine.jpg";

export type Service = {
  slug: string;
  name: string;
  /** Illustrative starting price in INR, not a verified market rate. */
  price: number;
  blurb: string;
  rating: number;
  reviews: number;
  image: string;
  categorySlug: string;
  categoryName: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  image: string;
  services: Service[];
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Stable demo numbers derived from the name, so ratings never change between renders.
function seed(text: string): number {
  let h = 7;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 9973;
  return h;
}

type Row = [name: string, price: number, blurb: string];

const serviceImages: Record<string, string> = {
  "ac-and-cooling/ac-general-service": svcAc,
  "electrical/fan-repair-and-installation": svcFan,
  "carpentry/lock-installation": svcLock,
  "painting-and-home-improvement/full-home-painting": svcPainting,
  "other-services/pest-control": svcPest,
  "cleaning-services/sofa-cleaning": svcSofa,
  "plumbing/tap-and-faucet-repair": svcTap,
  "appliance-repair/washing-machine-repair": svcWashing,
};

function makeCategory(
  name: string,
  tagline: string,
  description: string,
  icon: LucideIcon,
  image: string,
  rows: Row[],
): Category {
  const slug = slugify(name);
  return {
    slug,
    name,
    tagline,
    description,
    icon,
    image,
    services: rows.map(([serviceName, price, blurb]) => {
      const serviceSlug = slugify(serviceName);
      const h = seed(slug + serviceName);
      return {
        slug: serviceSlug,
        name: serviceName,
        price,
        blurb,
        rating: 4.5 + (h % 5) / 10,
        reviews: 120 + (h % 2300),
        image: serviceImages[`${slug}/${serviceSlug}`] ?? image,
        categorySlug: slug,
        categoryName: name,
      };
    }),
  };
}

export const categories: Category[] = [
  makeCategory(
    "Plumbing",
    "Leaks, fittings and drains",
    "From a dripping tap to a blocked drain, book a plumber for quick, tidy repairs and new fittings.",
    Droplets,
    catPlumbing,
    [
      ["Tap and Faucet Repair", 149, "Fix dripping, loose or jammed taps and mixers."],
      ["Pipe Leakage", 249, "Trace and seal leaking pipes, joints and connections."],
      ["Bathroom Fittings", 299, "Install showers, health faucets, towel rods and accessories."],
      ["Drainage Cleaning", 349, "Clear blocked sinks, floor traps and drain lines."],
      ["Water Tank Repair", 499, "Repair tank leaks, float valves and inlet lines."],
      ["Washbasin Installation", 399, "Fit a new washbasin with waste pipe and tap connection."],
      ["Toilet Repair", 249, "Fix flush tanks, seat covers, leaks and blockages."],
      ["Water Motor Repair", 449, "Diagnose and repair water pumps and motors."],
    ],
  ),
  makeCategory(
    "Electrical",
    "Wiring, fans and fixtures",
    "Safe electrical repairs and installations for fans, lights, switchboards and complete house wiring.",
    Zap,
    catElectrical,
    [
      ["Fan Repair and Installation", 149, "Install a new ceiling fan or fix noise, wobble and speed issues."],
      ["Switchboard Repair", 129, "Replace faulty switches, sockets and regulators."],
      ["House Wiring", 999, "New wiring, rewiring and concealed wiring work."],
      ["MCB and Fuse Repair", 199, "Fix tripping MCBs, blown fuses and distribution boards."],
      ["Light Installation", 119, "Fit tube lights, LED panels, chandeliers and decorative lights."],
      ["Inverter Repair", 349, "Service inverters and check batteries and connections."],
      ["Short Circuit Repair", 299, "Find and fix the cause of sparks and short circuits."],
      ["Doorbell Installation", 149, "Install wired or wireless doorbells."],
    ],
  ),
  makeCategory(
    "AC and Cooling",
    "Service, repair and gas refill",
    "Keep your home cool with AC servicing, installation, gas refills and refrigerator repairs.",
    Snowflake,
    catAc,
    [
      ["AC General Service", 499, "Filter, coil and drain cleaning for better cooling."],
      ["AC Installation", 1299, "Install split or window ACs with proper mounting and testing."],
      ["AC Uninstallation", 599, "Safely remove and pack your AC for shifting."],
      ["AC Gas Refill", 2199, "Leak check and refrigerant top-up."],
      ["AC Cooling Repair", 399, "Diagnose low cooling, noise or power issues."],
      ["AC Water Leakage", 449, "Fix indoor unit dripping and drain pipe blocks."],
      ["Refrigerator Repair", 349, "Repair cooling, compressor and thermostat problems."],
    ],
  ),
  makeCategory(
    "Carpentry",
    "Doors, furniture and fittings",
    "Skilled carpenters for furniture repairs, door and lock fitting, and kitchen hardware.",
    Hammer,
    catCarpentry,
    [
      ["Door Repair", 249, "Fix sagging, jammed or noisy doors and hinges."],
      ["Furniture Repair", 299, "Repair chairs, tables, shelves and drawers."],
      ["Bed Repair", 349, "Fix creaking frames, broken slats and storage hydraulics."],
      ["Wardrobe Repair", 299, "Repair hinges, channels, sliding doors and handles."],
      ["Modular Kitchen Fittings", 499, "Fit or repair kitchen channels, baskets and shutters."],
      ["Lock Installation", 199, "Install door locks, latches and digital locks."],
      ["Curtain Rod Installation", 149, "Drill and fit curtain rods and brackets."],
    ],
  ),
  makeCategory(
    "Appliance Repair",
    "Kitchen and home appliances",
    "Doorstep diagnosis and repair for the appliances your home depends on every day.",
    WashingMachine,
    catAppliance,
    [
      ["Washing Machine Repair", 349, "Fix drum, drainage, spin and power issues."],
      ["Refrigerator Repair", 349, "Repair cooling, compressor and thermostat problems."],
      ["Microwave Repair", 299, "Fix heating, turntable and keypad faults."],
      ["Television Repair", 399, "Repair display, sound and power problems for LED TVs."],
      ["Geyser Repair", 299, "Fix heating elements, thermostats and leaks."],
      ["RO Water Purifier Repair", 249, "Filter change, leak repair and full service."],
      ["Dishwasher Repair", 449, "Fix drainage, heating and cleaning performance."],
      ["Chimney Repair", 399, "Repair suction, motor and switch problems."],
    ],
  ),
  makeCategory(
    "Painting and Home Improvement",
    "Fresh walls, lasting finish",
    "Interior painting, waterproofing and wall treatments with clean, covered work areas.",
    PaintRoller,
    catPainting,
    [
      ["Full Home Painting", 8999, "Complete interior painting with surface preparation."],
      ["Wall Painting", 1499, "Repaint a single wall or room in the shade you choose."],
      ["Waterproofing", 2999, "Terrace, bathroom and wall waterproofing treatments."],
      ["Wall Putty", 1299, "Smooth, even putty finish before painting."],
      ["Dampness Treatment", 1999, "Treat seepage, peeling and damp patches."],
      ["Wall Texture", 2499, "Designer textures and accent wall finishes."],
    ],
  ),
  makeCategory(
    "Cleaning Services",
    "Deep cleaning, room by room",
    "Trained cleaning teams with their own equipment for kitchens, bathrooms, sofas and whole homes.",
    Sparkles,
    catCleaning,
    [
      ["Bathroom Deep Cleaning", 449, "Descaling and deep cleaning of tiles, fittings and floors."],
      ["Kitchen Cleaning", 899, "Degrease counters, cabinets, tiles and appliances."],
      ["Sofa Cleaning", 499, "Shampoo and vacuum cleaning for fabric and leather sofas."],
      ["Carpet Cleaning", 399, "Deep shampoo cleaning and stain treatment."],
      ["Water Tank Cleaning", 699, "Drain, scrub and disinfect overhead and underground tanks."],
      ["Full Home Deep Cleaning", 2999, "Top-to-bottom cleaning of every room."],
      ["Chimney Cleaning", 599, "Remove oil and grease from filters and ducts."],
    ],
  ),
  makeCategory(
    "Other Services",
    "Everything else your home needs",
    "Pest control, locksmiths, CCTV, shifting and general home maintenance in one place.",
    Wrench,
    catOther,
    [
      ["Pest Control", 799, "Treatment for cockroaches, ants, termites and bed bugs."],
      ["Locksmith", 299, "Lock opening, key duplication and lock replacement."],
      ["CCTV Installation", 999, "Install and configure home security cameras."],
      ["RO Installation", 399, "Install a new water purifier with all connections."],
      ["Home Shifting", 4999, "Packing, loading and moving within the city."],
      ["Furniture Assembly", 349, "Assemble beds, wardrobes, tables and flat-pack furniture."],
      ["Mosquito Net Installation", 599, "Custom nets for windows and doors."],
      ["General Home Maintenance", 249, "A handyman for the small jobs around your home."],
    ],
  ),
];

export const allServices: Service[] = categories.flatMap((c) => c.services);

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getService = (categorySlug: string, serviceSlug: string) =>
  getCategory(categorySlug)?.services.find((s) => s.slug === serviceSlug);

export const popularServices: Service[] = Object.keys(serviceImages)
  .map((key) => {
    const [categorySlug = "", serviceSlug = ""] = key.split("/");
    return getService(categorySlug, serviceSlug);
  })
  .filter((s): s is Service => Boolean(s));

// Words customers type that do not appear in the service names themselves.
const categoryKeywords: Record<string, string> = {
  plumbing: "plumber",
  electrical: "electrician electric",
  "ac-and-cooling": "air conditioner conditioning technician",
  carpentry: "carpenter wood",
  "appliance-repair": "technician",
  "painting-and-home-improvement": "painter paint",
  "cleaning-services": "cleaner clean",
  "other-services": "handyman",
};

/** Every word typed must start a word in the service name, category, description or keywords. */
export function searchServices(query: string, categorySlug?: string): Service[] {
  const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return allServices.filter((s) => {
    if (categorySlug && s.categorySlug !== categorySlug) return false;
    if (tokens.length === 0) return true;
    const words = `${s.name} ${s.categoryName} ${s.blurb} ${categoryKeywords[s.categorySlug] ?? ""}`
      .toLowerCase()
      .split(/[^a-z0-9]+/);
    return tokens.every((t) => words.some((w) => w.startsWith(t)));
  });
}

export const timeSlots = [
  "08:00 – 10:00",
  "10:00 – 12:00",
  "12:00 – 14:00",
  "14:00 – 16:00",
  "16:00 – 18:00",
  "18:00 – 20:00",
];

export const cities = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Ahmedabad",
  "Kolkata",
  "Jaipur",
];

export const popularSearches = ["AC Repair", "Electrician", "Plumber", "Washing Machine Repair"];
