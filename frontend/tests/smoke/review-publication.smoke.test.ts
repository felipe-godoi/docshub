import { describe, expect, it } from "vitest";
import { renderReviewQueuePage } from "../../src/pages/review-queue-page";

describe("review publication smoke", () => {
  it("renders the redesigned review hierarchy and empty queue guidance", () => {
    const markup = renderReviewQueuePage();

    expect(markup).toContain("Review queue");
    expect(markup).toContain("Chief editors can approve");
    expect(markup).toContain("No submissions waiting right now");
  });
});
