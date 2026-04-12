import { describe, expect, it } from "vitest";
import { renderAiContextExportPanel } from "../../src/components/ai-context-export-panel";
import { renderDocumentEditorForm } from "../../src/components/document-editor-form";

describe("accessibility baseline", () => {
  it("renders labeled authoring controls", () => {
    const markup = renderDocumentEditorForm();

    expect(markup).toContain('aria-label="Document editor form"');
    expect(markup).toContain("Document title");
    expect(markup).toContain('type="submit"');
  });

  it("renders export actions with descriptive copy", () => {
    const markup = renderAiContextExportPanel();

    expect(markup).toContain("Includes");
    expect(markup).toContain("Excludes");
    expect(markup).toContain('type="button"');
  });
});
