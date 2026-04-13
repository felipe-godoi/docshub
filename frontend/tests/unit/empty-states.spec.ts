import { describe, expect, it } from "vitest";
import { renderProjectDocumentsPage } from "../../src/pages/project-documents-page";
import { renderProjectsPage } from "../../src/pages/projects-page";
import { renderReviewQueuePage } from "../../src/pages/review-queue-page";

describe("empty states", () => {
  it("describes the empty project state", () => {
    expect(renderProjectsPage()).toContain("No projects yet");
  });

  it("describes the empty project documents state", () => {
    expect(renderProjectDocumentsPage()).toContain("No project documents found yet");
  });

  it("describes the empty review queue state", () => {
    expect(renderReviewQueuePage()).toContain("No submissions waiting right now");
  });
});
