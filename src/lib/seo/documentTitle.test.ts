import { describe, expect, it } from "vitest";
import { buildDocumentTitle, fitMetaDescription } from "./documentTitle";

describe("fitMetaDescription", () => {
  it("leaves descriptions of 160 characters or fewer unchanged", () => {
    const text = "A short, complete description.";
    expect(fitMetaDescription(text)).toBe(text);
    const exact = "x".repeat(160);
    expect(fitMetaDescription(exact)).toBe(exact);
  });

  it("ends on the last complete sentence that fits", () => {
    const first = "Learn how a 30-day rolling broadband option works, including notice, exit charges and what is confirmed before you accept.";
    const text = `${first} Exact address-specific price, speed, setup and any network charge are shown before acceptance.`;
    const out = fitMetaDescription(text);
    expect(out).toBe(first);
    expect(out.length).toBeLessThanOrEqual(160);
  });

  it("cuts at a word and marks the cut when no sentence end is usable", () => {
    const text = "Broadband for renters and students comparing flexible rolling options with fixed terms, setup, router choices, notice periods, moving home and every charge that can apply";
    const out = fitMetaDescription(text);
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith("…")).toBe(true);
    expect(out).not.toMatch(/\s…$/);
    expect(text.startsWith(out.slice(0, -1))).toBe(true);
  });
});

describe("buildDocumentTitle", () => {
  it("adds the brand once and keeps titles within 65 characters", () => {
    expect(buildDocumentTitle("Student Broadband & Wi-Fi UK: Avoid Long Contracts")).toBe(
      "Student Broadband & Wi-Fi UK: Avoid Long Contracts | OCCTA",
    );
    expect(buildDocumentTitle("Already branded | OCCTA")).toBe("Already branded | OCCTA");
    expect(buildDocumentTitle("A".repeat(40) + " " + "B".repeat(40)).length).toBeLessThanOrEqual(65);
  });
});
