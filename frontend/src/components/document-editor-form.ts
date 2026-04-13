import { renderActionGroup, renderButton, renderTextField, renderTextareaField } from "./ui";

export function renderDocumentEditorForm(): string {
  return `
    <form class="ui-form" aria-label="Document editor form">
      ${renderTextField({
        label: "Document title",
        hint: "Use a stable title that signals the official topic clearly.",
        name: "title",
        placeholder: "Official API Guidelines"
      })}
      ${renderTextField({
        label: "Summary",
        hint: "Give reviewers enough context to approve quickly.",
        name: "summary",
        placeholder: "Brief summary for reviewers and readers"
      })}
      ${renderTextareaField({
        label: "Markdown body",
        hint: "Keep the structure scannable for both readers and reviewers.",
        name: "bodyMarkdown",
        rows: 12,
        placeholder: "## Context&#10;&#10;Write Markdown content here"
      })}
      ${renderActionGroup(
        [
          renderButton({ label: "Save draft", variant: "ghost" }),
          renderButton({ label: "Submit for review", type: "submit" })
        ].join("")
      )}
    </form>
  `;
}
