import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ALL_EXPERIENCE_LOCALES,
  calculateBoardFootprint,
  getRegionalHubStatus,
  resolveVisualRegion,
} from "./regional-experience";

describe("Regional Experience & Design DNA", () => {
  it("resolves visual regions including Israel RTL under EU", () => {
    expect(resolveVisualRegion("US", "en")).toBe("US");
    expect(resolveVisualRegion("CA", "fr")).toBe("CA");
    expect(resolveVisualRegion("EU", "de")).toBe("EU");
    expect(resolveVisualRegion("EU", "he")).toBe("IL");
    expect(resolveVisualRegion("UA", "uk")).toBe("UA");
    expect(ALL_EXPERIENCE_LOCALES).toHaveLength(16);
  });

  it("calculates and clamps board floor/wall footprint accurately", () => {
    const low = calculateBoardFootprint(5);
    expect(low.angleDeg).toBe(12);
    expect(low.floorCm).toBeGreaterThan(220);
    expect(low.wallHeightCm).toBeLessThan(65);
    expect(low.floorFeetInches).toMatch(/^\d+'\d{1,2}"$/);

    const std = calculateBoardFootprint(20);
    expect(std.angleDeg).toBe(20);
    expect(std.floorCm).toBe(226);
    expect(std.wallHeightCm).toBe(82);

    const high = calculateBoardFootprint(55);
    expect(high.angleDeg).toBe(35);
    expect(high.storedFootprintSqFt).toBe(4.8);
    expect(high.storedFootprintSqM).toBe(0.45);
  });

  it("computes local hub online/offline status across all 5 regions", () => {
    const wedEveningUtc = new Date("2026-12-02T19:00:00Z");
    const us = getRegionalHubStatus("US", wedEveningUtc);
    const ca = getRegionalHubStatus("CA", wedEveningUtc);
    const eu = getRegionalHubStatus("EU", wedEveningUtc);
    const il = getRegionalHubStatus("IL", wedEveningUtc);
    const ua = getRegionalHubStatus("UA", wedEveningUtc);

    expect(us.isOnline).toBe(true);
    expect(us.hubCity).toBe("Glendale, CA");
    expect(ca.isOnline).toBe(true);
    expect(eu.isOnline).toBe(false);
    expect(il.isOnline).toBe(false);
    expect(ua.isOnline).toBe(false);

    const wedMorningUtc = new Date("2026-12-02T11:00:00Z");
    expect(getRegionalHubStatus("EU", wedMorningUtc).isOnline).toBe(true);
    expect(getRegionalHubStatus("IL", wedMorningUtc).isOnline).toBe(true);
    expect(getRegionalHubStatus("UA", wedMorningUtc).isOnline).toBe(true);
  });

  it("defines CSS theme tokens for all 5 regions and Hebrew RTL typography", () => {
    const css = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf-8");
    expect(css).toContain('html[data-region="US"]');
    expect(css).toContain('html[data-region="CA"]');
    expect(css).toContain('html[data-region="EU"]');
    expect(css).toContain('html[data-region="IL"]');
    expect(css).toContain('html[data-region="UA"]');
    expect(css).toContain('html[lang="he"]');
    expect(css).toContain(".regional-hero-bg");
    expect(css).toContain(".regional-hero-motif");
    expect(css).toContain(".regional-tint-band");
    expect(css).toContain(".regional-card");
  });

  it("enforces brand and FDA/FTC guardrails across all 4 new regional interactive components", () => {
    const files = [
      "src/components/sections/InteractiveRoomVisualizerSection.tsx",
      "src/components/sections/LocalTrustMirrorSection.tsx",
      "src/components/sections/WoodCraftsmanshipInspector.tsx",
      "src/components/sections/DailySpineRitualBuilder.tsx",
    ];
    for (const rel of files) {
      const src = readFileSync(resolve(process.cwd(), rel), "utf-8");
      expect(src).not.toMatch(/BackBrush|FDA\s*approved|FDA\s*Listed|555-/i);
    }
  });
});
