import { describe, expect, it } from "vitest";
import { renderAiContextExportPanel } from "../../src/components/ai-context-export-panel";
import { renderAppShell } from "../../src/components/app-shell";
import { renderDocumentEditorForm } from "../../src/components/document-editor-form";

describe("accessibility baseline", () => {
  it("renders labeled authoring controls with hints", () => {
    const markup = renderDocumentEditorForm();

    expect(markup).toContain('aria-label="Document editor form"');
    expect(markup).toContain("Document title");
    expect(markup).toContain("Summary");
    expect(markup).toContain("Markdown body");
    expect(markup).toContain('type="submit"');
  });

  it("renders export actions with descriptive copy", () => {
    const markup = renderAiContextExportPanel();

    expect(markup).toContain("Includes");
    expect(markup).toContain("Excludes");
    expect(markup).toContain("Export package");
  });

  it("marks the active shell route for keyboard and screen reader context", () => {
    const markup = renderAppShell("<section>content</section>", { route: "aiContext" });

    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain("Primary navigation");
  });
});
