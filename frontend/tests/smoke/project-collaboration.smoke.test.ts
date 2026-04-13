import { describe, expect, it } from "vitest";
import { renderDocumentEditorPage } from "../../src/pages/document-editor-page";
import { renderProjectDocumentsPage } from "../../src/pages/project-documents-page";
import { renderProjectsPage } from "../../src/pages/projects-page";

describe("project collaboration smoke", () => {
  it("renders the project dashboard empty state and collaboration guidance", () => {
    const markup = renderProjectsPage();

    expect(markup).toContain("Project-scoped knowledge");
    expect(markup).toContain("Manage the active list");
    expect(markup).toContain("No projects yet");
  });

  it("renders scoped document navigation and editor checklist", () => {
    expect(renderProjectDocumentsPage()).toContain("Search, browse, archive");
    expect(renderDocumentEditorPage()).toContain("Before you submit");
  });
});
