import { renderVersionHistoryPanel } from "../components/version-history-panel";
import { renderBadge, renderCard, renderFeedbackBanner, renderPageIntro } from "../components/ui";

export function renderDocumentReaderPage(): string {
  return `
    <section class="ui-page-grid ui-page-grid--reader">
      ${renderCard({
        tone: "accent",
        tag: "article",
        children: `
          ${renderPageIntro({
            eyebrow: "Official Version",
            title: "Selected document",
            description: "Approved documentation content appears in a calmer reading layout with clearer status communication.",
            meta: [renderBadge("Approved content", "success"), renderBadge("Reader-first", "brand")]
          })}
          <div class="ui-prose" style="margin-top:1.25rem">
            <p>Approved documentation content will appear here.</p>
          </div>
          <div style="margin-top:1.25rem">
            ${renderFeedbackBanner("AI readiness can only be enabled after this document has an approved official version.", "success")}
          </div>
        `
      })}
      ${renderCard({
        tone: "soft",
        tag: "aside",
        children: `
          <p class="ui-eyebrow">Version history</p>
          <h3 class="ui-section-title" style="font-size:1.2rem">Editorial timeline</h3>
          <div style="margin-top:1rem">${renderVersionHistoryPanel()}</div>
        `
      })}
    </section>
  `;
}
