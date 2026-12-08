import { describe, expect, it } from "vitest";
import { activeSection, projects, linkedin, github } from "@/lib/content";
describe("Personal portfolio rules", () => {
  it("keeps work and journal tabs active on their detail routes", () => {
    expect(activeSection("/work/cubex")).toBe("Work");
    expect(activeSection("/journal/learning-through-exploration")).toBe("Journal");
    expect(activeSection("/about")).toBe("About");
    expect(activeSection("/contact")).toBe("Let's Talk");
    expect(activeSection("/")).toBe("Home");
  });
  it("separates all supplied software, games and Figma projects", () => {
    expect(projects.filter((p) => p.discipline === "Software").map((p) => p.slug)).toEqual([
      "hostelx",
      "careerpilotx",
      "nimbus-os",
      "pcis",
      "invitelyx",
    ]);
    expect(projects.filter((p) => p.discipline === "Games").map((p) => p.slug)).toEqual([
      "cubex",
      "3d-game-development",
      "horror-game",
      "other-game-projects",
    ]);
    expect(projects.filter((p) => p.discipline === "Figma").map((p) => p.slug)).toEqual([
      "stranger-things",
      "transformers",
      "harry-potter",
    ]);
  });
  it("uses the supplied LinkedIn destination", () => {
    expect(linkedin).toBe("https://www.linkedin.com/in/bhavinash-vemuluri-a37536287");
  });
  it("uses the supplied GitHub profile", () => {
    expect(github).toBe("https://github.com/bhavinash64-cpu");
  });
  it("links CareerPilotX to its inspected repository without misidentifying CubeY as CubeX", () => {
    expect(projects.find((p) => p.slug === "careerpilotx")?.repository).toBe(
      "https://github.com/bhavinash64-cpu/CareerPilotX",
    );
    expect(projects.find((p) => p.slug === "cubex")?.repository).toBeUndefined();
  });
  it("ensures every project has a non-empty summary, status, and tags for case study rendering", () => {
    for (const p of projects) {
      expect(p.summary.trim().length).toBeGreaterThan(0);
      expect(p.status.trim().length).toBeGreaterThan(0);
      expect(p.tags.length).toBeGreaterThan(0);
    }
  });
});
