import { renderReviewDecisionForm } from "../components/review-decision-form";
import { renderBadge, renderCard, renderEmptyState, renderPageIntro, renderStatList } from "../components/ui";

export function renderReviewQueuePage(): string {
  return `
    <section class="ui-page-grid ui-page-grid--two">
      ${renderCard({
        tone: "accent",
        children: `
          ${renderPageIntro({
            eyebrow: "Editorial Review",
            title: "Review queue",
            description: "Chief editors can approve, reject, or request changes before publication with a clearer decision surface.",
            meta: [renderBadge("Primary review flow", "warning"), renderBadge("No workflow changes", "brand")]
          })}
          <div style="margin-top:1.25rem">${renderReviewDecisionForm()}</div>
        `
      })}
      <div class="ui-stack">
        ${renderCard({
          children: `
            <div class="ui-split">
              <div>
                <p class="ui-eyebrow">Queue metrics</p>
                <h3 class="ui-section-title" style="font-size:1.2rem">Editorial load</h3>
              </div>
              ${renderBadge("Live summary")}
            </div>
            <div style="margin-top:1rem">
              ${renderStatList([
                { label: "Pending reviews", value: "0" },
                { label: "Approved today", value: "0" },
                { label: "Rejected today", value: "0" }
              ])}
            </div>
          `
        })}
        ${renderCard({
          tone: "soft",
          children: renderEmptyState({
            title: "No submissions waiting right now",
            description: "When the queue fills, this panel should keep status, urgency, and review actions easy to scan."
          })
        })}
      </div>
    </section>
  `;
}
