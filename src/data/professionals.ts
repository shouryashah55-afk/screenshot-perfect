import cust1 from "@/assets/cust-1.jpg";
import cust2 from "@/assets/cust-2.jpg";
import cust3 from "@/assets/cust-3.jpg";
import cust4 from "@/assets/cust-4.jpg";
import pro1 from "@/assets/pro-1.jpg";
import pro2 from "@/assets/pro-2.jpg";
import pro3 from "@/assets/pro-3.jpg";
import pro4 from "@/assets/pro-4.jpg";
import pro5 from "@/assets/pro-5.jpg";
import pro6 from "@/assets/pro-6.jpg";
import pro7 from "@/assets/pro-7.jpg";
import pro8 from "@/assets/pro-8.jpg";
import pro9 from "@/assets/pro-9.jpg";
import pro10 from "@/assets/pro-10.jpg";

import { getCategory, slugify, timeSlots } from "./catalog";

export type Review = { name: string; rating: number; text: string; when: string };

export type Professional = {
  id: string;
  name: string;
  photo: string;
  categorySlug: string;
  specialization: string;
  experience: number;
  rating: number;
  reviewCount: number;
  jobs: number;
  /** Demo flag only: no real-world verification has been carried out. */
  verified: boolean;
  /** Illustrative visit charge in INR. */
  visitCharge: number;
  available: boolean;
  distanceKm: number;
  area: string;
  about: string;
  skills: string[];
  slots: string[];
  reviews: Review[];
};

const reviewPool: Review[] = [
  { name: "Neha Kapoor", rating: 5, text: "Arrived on time, explained the problem clearly and finished the work neatly.", when: "2 weeks ago" },
  { name: "Sanjay Gupta", rating: 5, text: "Very polite and skilled. The price matched what was shown while booking.", when: "1 month ago" },
  { name: "Meera Joshi", rating: 4, text: "Good work overall. Took a little longer than expected but the result is solid.", when: "1 month ago" },
  { name: "Aditya Rao", rating: 5, text: "Cleaned up after the job and gave useful maintenance tips. Will book again.", when: "2 months ago" },
  { name: "Farah Khan", rating: 4, text: "Professional and well equipped. Booking the slot was really easy.", when: "3 months ago" },
  { name: "Harpreet Kaur", rating: 5, text: "Fixed an issue two others could not. Honest about what needed replacing.", when: "3 months ago" },
];

type Row = [
  name: string,
  photo: string,
  categorySlug: string,
  specialization: string,
  experience: number,
  rating: number,
  reviewCount: number,
  jobs: number,
  verified: boolean,
  visitCharge: number,
  available: boolean,
  distanceKm: number,
  area: string,
  skills: string[],
];

const rows: Row[] = [
  ["Rajesh Kumar", pro1, "plumbing", "Plumber", 12, 4.9, 482, 1840, true, 149, true, 1.8, "Andheri West, Mumbai", ["Leak detection", "Bathroom fittings", "Drain cleaning", "Water motors"]],
  ["Imran Sheikh", pro2, "electrical", "Electrician", 9, 4.8, 356, 1320, true, 129, true, 2.6, "Bandra East, Mumbai", ["House wiring", "MCB and DB work", "Fan installation", "Inverters"]],
  ["Suresh Patil", pro3, "ac-and-cooling", "AC Technician", 8, 4.7, 298, 1105, true, 199, false, 4.2, "Powai, Mumbai", ["Split AC service", "Gas refill", "Installation", "Refrigerators"]],
  ["Manoj Vishwakarma", pro4, "carpentry", "Carpenter", 15, 4.9, 521, 2260, true, 179, true, 3.1, "Goregaon, Mumbai", ["Furniture repair", "Modular kitchens", "Door and lock fitting", "Wardrobes"]],
  ["Deepak Nair", pro5, "appliance-repair", "Appliance Repair Technician", 7, 4.6, 214, 870, false, 199, true, 5.4, "Chembur, Mumbai", ["Washing machines", "Microwaves", "Geysers", "RO purifiers"]],
  ["Anil Yadav", pro6, "painting-and-home-improvement", "Painter", 11, 4.8, 187, 640, true, 249, true, 6.8, "Thane West", ["Interior painting", "Waterproofing", "Wall putty", "Dampness treatment"]],
  ["Lakshmi Devi", pro7, "cleaning-services", "Deep Cleaning Specialist", 6, 4.9, 403, 1490, true, 149, true, 2.2, "Malad West, Mumbai", ["Kitchen deep cleaning", "Bathroom descaling", "Sofa shampooing", "Full home cleaning"]],
  ["Vikram Singh", pro8, "other-services", "Pest Control and CCTV Expert", 5, 4.5, 156, 520, false, 199, false, 8.5, "Navi Mumbai", ["Pest control", "CCTV setup", "RO installation", "Home maintenance"]],
  ["Arjun Reddy", pro9, "electrical", "Electrician", 4, 4.6, 98, 310, false, 99, true, 0.9, "Andheri East, Mumbai", ["Light installation", "Switchboards", "Doorbells", "Short circuit repair"]],
  ["Sunita Sharma", pro10, "painting-and-home-improvement", "Wall Texture Artist", 5, 4.7, 121, 290, true, 299, true, 7.4, "Borivali, Mumbai", ["Wall textures", "Accent walls", "Wall painting", "Colour consultation"]],
];

export const professionals: Professional[] = rows.map((r, index) => {
  const [name, photo, categorySlug, specialization, experience, rating, reviewCount, jobs, verified, visitCharge, available, distanceKm, area, skills] = r;
  const categoryName = getCategory(categorySlug)?.name ?? "home services";
  return {
    id: slugify(name),
    name,
    photo,
    categorySlug,
    specialization,
    experience,
    rating,
    reviewCount,
    jobs,
    verified,
    visitCharge,
    available,
    distanceKm,
    area,
    skills,
    about: `${name.split(" ")[0]} has ${experience} years of hands-on experience in ${categoryName.toLowerCase()} and is known for tidy work and clear communication. This is a sample profile created for the FIXORA demo.`,
    slots: timeSlots.filter((_, i) => (i + index) % 3 !== 0),
    reviews: [0, 1, 2].map((i) => reviewPool[(index + i * 2) % reviewPool.length]).filter((x): x is Review => Boolean(x)),
  };
});

export const getProfessional = (id: string) => professionals.find((p) => p.id === id);

export const testimonials = [
  { name: "Priya Menon", photo: cust1, rating: 5, category: "AC and Cooling", text: "Booked an AC service in under two minutes. The slot I picked was honoured and the pricing was exactly what I saw up front.", city: "Bengaluru" },
  { name: "Rohan Mehta", photo: cust2, rating: 5, category: "Plumbing", text: "A leaking pipe at 9 pm had me worried. I booked a morning slot and the whole thing was sorted before I left for work.", city: "Mumbai" },
  { name: "Ananya Iyer", photo: cust3, rating: 4, category: "Cleaning Services", text: "The deep cleaning team was thorough and respectful of our home. The kitchen looks brand new again.", city: "Chennai" },
  { name: "Karan Malhotra", photo: cust4, rating: 5, category: "Electrical", text: "Clear profiles, real reviews and no haggling. Finding an electrician has never been this simple.", city: "Delhi" },
];

export type ProSearch = {
  category?: string;
  sort?: string;
  /** Minimum rating. */
  rating?: number;
  /** Maximum visit charge in INR. */
  price?: number;
  /** Minimum years of experience. */
  exp?: number;
  /** Maximum distance in km. */
  distance?: number;
  available?: boolean;
};

export function withFilter(prev: ProSearch, key: keyof ProSearch, raw: string): ProSearch {
  const next: ProSearch = { ...prev };
  delete next[key];
  if (raw === "any" || raw === "") return next;
  if (key === "category" || key === "sort") next[key] = raw;
  else if (key === "available") next.available = true;
  else if (Number.isFinite(Number(raw))) next[key] = Number(raw);
  return next;
}

export function filterProfessionals(list: Professional[], f: ProSearch): Professional[] {
  const out = list.filter(
    (p) =>
      (!f.category || p.categorySlug === f.category) &&
      (f.rating === undefined || p.rating >= f.rating) &&
      (f.price === undefined || p.visitCharge <= f.price) &&
      (f.exp === undefined || p.experience >= f.exp) &&
      (f.distance === undefined || p.distanceKm <= f.distance) &&
      (!f.available || p.available),
  );
  const sorters: Record<string, (a: Professional, b: Professional) => number> = {
    rating: (a, b) => b.rating - a.rating,
    price: (a, b) => a.visitCharge - b.visitCharge,
    distance: (a, b) => a.distanceKm - b.distanceKm,
    experience: (a, b) => b.experience - a.experience,
  };
  const sorter = f.sort ? sorters[f.sort] : undefined;
  return sorter ? [...out].sort(sorter) : out;
}
