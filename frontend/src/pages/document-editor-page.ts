import { renderDocumentEditorForm } from "../components/document-editor-form";
import { renderBadge, renderCard, renderPageIntro, renderStatList } from "../components/ui";

export function renderDocumentEditorPage(): string {
  return `
    <section class="ui-page-grid ui-page-grid--editor">
      ${renderCard({
        tone: "accent",
        children: `
          ${renderPageIntro({
            eyebrow: "Authoring",
            title: "Document editor",
            description: "The editing surface keeps the form dominant while preserving a calmer reading rhythm for long content.",
            meta: [renderBadge("Primary authoring flow", "brand"), renderBadge("Review ready", "warning")]
          })}
          <div style="margin-top:1.25rem">${renderDocumentEditorForm()}</div>
        `
      })}
      ${renderCard({
        tone: "soft",
        tag: "aside",
        children: `
          <p class="ui-eyebrow">Submission checklist</p>
          <h3 class="ui-section-title" style="font-size:1.2rem">Before you submit</h3>
          <div style="margin-top:1rem">
            ${renderStatList([
              { label: "Slug", value: "Keep the slug stable inside the project scope." },
              { label: "Summary", value: "Summarize the change so reviewers can approve faster." },
              { label: "Body", value: "Submit only when the Markdown body is ready for editorial review." }
            ])}
          </div>
        `
      })}
    </section>
  `;
}
