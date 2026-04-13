import { renderButton, renderCard } from "./ui";

export function renderAiContextExportPanel(): string {
  return renderCard({
    tone: "soft",
    children: `
      <p class="ui-eyebrow">AI export</p>
      <h3 class="ui-section-title" style="font-size:1.25rem">Guarded package output</h3>
      <p class="ui-section-copy">Export a JSON package containing only approved, AI-ready documentation.</p>
      <dl class="ui-stack" style="margin-top:1rem">
        <div class="ui-banner ui-banner--info">
          <dt class="ui-eyebrow" style="margin-bottom:0.45rem">Includes</dt>
          <dd>Official version body, version metadata, project identity, and editorial traceability.</dd>
        </div>
        <div class="ui-banner ui-banner--warning">
          <dt class="ui-eyebrow" style="margin-bottom:0.45rem">Excludes</dt>
          <dd>Drafts, rejected proposals, and documents that are not explicitly marked AI-ready.</dd>
        </div>
      </dl>
      <div style="margin-top:1rem">
        ${renderButton({ label: "Export package", variant: "secondary" })}
      </div>
    `
  });
}
