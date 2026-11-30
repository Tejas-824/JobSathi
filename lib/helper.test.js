import { describe, it, expect } from "vitest";
import { entriesToMarkdown } from "./helper";

describe("entriesToMarkdown", () => {
  it("returns empty string for no entries", () => {
    expect(entriesToMarkdown([], "Projects")).toBe("");
  });

  it("shows Present for current roles", () => {
    const md = entriesToMarkdown(
      [{ title: "Dev", organization: "Acme", startDate: "Jan 2026", current: true, description: "Built things" }],
      "Work Experience"
    );
    expect(md).toContain("Jan 2026 - Present");
  });
});