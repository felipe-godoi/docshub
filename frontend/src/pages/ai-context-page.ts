import { renderAiContextExportPanel } from "../components/ai-context-export-panel";
import { renderBadge, renderCard, renderFeedbackBanner, renderPageIntro } from "../components/ui";

export function renderAiContextPage(): string {
  return `
    <section class="ui-page-grid ui-page-grid--two">
      ${renderCard({
        tone: "accent",
        children: `
          ${renderPageIntro({
            eyebrow: "AI Context",
            title: "Trusted context export",
            description: "Only approved, AI-ready documents should be exported for downstream systems.",
            meta: [renderBadge("Guarded output", "brand"), renderBadge("Draft-safe", "warning")]
          })}
          <div style="margin-top:1.25rem">
            ${renderFeedbackBanner("Teams can flag official content for AI usage without exposing drafts or rejected editorial work.", "info")}
          </div>
        `
      })}
      ${renderAiContextExportPanel()}
    </section>
  `;
}
