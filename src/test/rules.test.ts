import { describe, expect, it } from "vitest";

import { searchServices } from "@/data/catalog";
import { filterProfessionals, professionals } from "@/data/professionals";
import { isValidIndianMobile, isValidPin } from "@/lib/validation";

describe("Indian mobile numbers", () => {
  it("accepts 10 digits starting 6-9, with or without +91", () => {
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("+91 98765 43210")).toBe(true);
  });
  it("rejects short numbers and ones starting below 6", () => {
    expect(isValidIndianMobile("98765")).toBe(false);
    expect(isValidIndianMobile("5876543210")).toBe(false);
  });
});

describe("Indian PIN codes", () => {
  it("accepts 6 digits not starting with 0", () => {
    expect(isValidPin("400053")).toBe(true);
    expect(isValidPin("040005")).toBe(false);
    expect(isValidPin("40005")).toBe(false);
  });
});

describe("service search", () => {
  it("finds plumbing services for 'Plumber' and AC repairs for 'AC Repair'", () => {
    expect(searchServices("Plumber").every((s) => s.categorySlug === "plumbing")).toBe(true);
    expect(searchServices("Plumber").length).toBe(8);
    expect(searchServices("AC Repair").map((s) => s.name)).toContain("AC Cooling Repair");
    expect(searchServices("zzzz")).toEqual([]);
  });
});

describe("professional filters", () => {
  it("applies rating, price, availability and distance limits", () => {
    const out = filterProfessionals(professionals, { rating: 4.8, price: 150, available: true, distance: 3 });
    expect(out.map((p) => p.name).sort()).toEqual(["Imran Sheikh", "Lakshmi Devi", "Rajesh Kumar"]);
  });
});
