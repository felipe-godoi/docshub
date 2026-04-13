import { renderBadge, renderCard, renderStatList } from "./ui";

export function renderVersionHistoryPanel(): string {
  return `
    <div class="ui-stack">
      ${renderCard({
        tone: "soft",
        children: `
          <div class="ui-split">
            <div>
              <p class="ui-eyebrow">Version timeline</p>
              <h4 class="ui-section-title" style="font-size:1.1rem">v1</h4>
            </div>
            ${renderBadge("Published", "success")}
          </div>
          <p class="ui-section-copy">Published version placeholder with room for approval state, editorial context, and publish timing.</p>
        `
      })}
      ${renderStatList([
        { label: "Status", value: "Approved for readers and AI readiness review." },
        { label: "Traceability", value: "Editorial history stays visible without overpowering the document." }
      ])}
    </div>
  `;
}
