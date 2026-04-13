import { renderButton, renderSelectField, renderTextareaField } from "./ui";

export function renderReviewDecisionForm(): string {
  return `
    <form class="ui-form" aria-label="Review decision form">
      ${renderSelectField({
        label: "Decision",
        hint: "Choose the editorial outcome for the current submission.",
        name: "decision",
        options: ["approve", "reject", "request_changes"]
      })}
      ${renderTextareaField({
        label: "Comment",
        hint: "Explain the decision so collaborators can act confidently.",
        name: "comment",
        rows: 5
      })}
      ${renderButton({ label: "Submit review", variant: "secondary", type: "submit" })}
    </form>
  `;
}
