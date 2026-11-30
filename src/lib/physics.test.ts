import { describe, it, expect } from "vitest";
import {
  calculateHsaPrice,
  calculateTractionPhysics,
  formatKlarnaBiWeekly,
  formatUSD,
  recommendBoardModel,
  recommendIncline,
} from "@/lib/physics";
import { buildCalculatorShareText } from "@/i18n/locales/catalog";
import { LOCALES } from "@/i18n/types";

describe("Biomechanical Traction Physics & Pricing Utilities", () => {
  it("calculates positive net axial traction for standard adult at 18 deg", () => {
    const res = calculateTractionPhysics(180, 18);
    expect(res.angleDegrees).toBe(18);
    expect(res.netTractionLbs).toBeGreaterThan(35);
    expect(res.netTractionLbs).toBeLessThan(55);
    expect(res.percentBodyWeight).toBeGreaterThan(20);
  });

  it("recommends Wide Heavy-Duty width for users over 210 lbs or 6'4\"", () => {
    const heavy = recommendBoardModel(235, 72);
    expect(heavy.slug).toBe("2-piece-folding-board");
    expect(heavy.width).toBe("wide");

    const tall = recommendBoardModel(190, 78);
    expect(tall.slug).toBe("2-piece-folding-board");
    expect(tall.width).toBe("wide");
  });

  it("recommends 3-Piece Travel board when portability is requested", () => {
    const travel = recommendBoardModel(170, 69, true);
    expect(travel.slug).toBe("3-piece-travel-board");
    expect(travel.width).toBe("standard");
  });

  it("recommends 2-Piece Folding board (with stand) for standard adults", () => {
    const std = recommendBoardModel(175, 70, false);
    expect(std.slug).toBe("2-piece-folding-board");
    expect(std.width).toBe("standard");
  });

  it("recommends gentle low-angle windows for hernia & pediatric goals", () => {
    expect(recommendIncline("hernia").startAngle).toBe(12);
    expect(recommendIncline("pediatric").startAngle).toBe(8);
    expect(recommendIncline("athlete").startAngle).toBe(22);
  });

  it("computes HSA/FSA 30% net price and bi-weekly Klarna splits accurately", () => {
    expect(calculateHsaPrice(450)).toBe(315);
    expect(formatUSD(450)).toBe("$450");
    expect(formatKlarnaBiWeekly(450)).toBe("$112.50");
  });

  it("formats prices and calculator share text with locale conventions and metric units", () => {
    expect(formatUSD(480, "en")).toMatch(/^\$480(\s+CAD)?$/);
    expect(formatUSD(480, "fr")).toMatch(/^480\s+\$\s+(US|CAD)$/);
    expect(formatUSD(9120, "fr")).toMatch(/^9 120 \$ (US|CAD)$/);
    expect(formatUSD(9120, "fr")).not.toMatch(/[\u00a0\u202f]/);
    expect(formatKlarnaBiWeekly(480, "en")).toMatch(/^\$120\.00(\s+CAD)?$/);
    expect(formatKlarnaBiWeekly(480, "fr")).toMatch(/^120,00\s+\$\s+(US|CAD)$/);
    expect(formatKlarnaBiWeekly(9120, "fr")).toMatch(/^2 280,00 \$ (US|CAD)$/);
    expect(formatKlarnaBiWeekly(9120, "fr")).not.toMatch(/[\u00a0\u202f]/);
    expect(formatKlarnaBiWeekly(480, "pl")).toMatch(/^\$120,00(\s+CAD)?$/);

    expect(buildCalculatorShareText("en", 18, 42, 40, "3-Piece")).toContain("42 lb");
    for (const loc of LOCALES.filter((l) => l !== "en")) {
      const text = buildCalculatorShareText(loc, 18, 42, 40, "Board");
      expect(text).not.toMatch(/\blb\b/i);
      expect(text).toMatch(/\d+\s?(kg|кг)/);
    }
  });
});
