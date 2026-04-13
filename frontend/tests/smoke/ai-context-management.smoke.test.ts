import { describe, expect, it } from "vitest";
import { renderAiContextPage } from "../../src/pages/ai-context-page";

describe("ai context smoke", () => {
  it("renders the AI export guardrails and exclusions", () => {
    const markup = renderAiContextPage();

    expect(markup).toContain("Trusted context export");
    expect(markup).toContain("Excludes");
    expect(markup).toContain("Guarded package output");
  });
});
