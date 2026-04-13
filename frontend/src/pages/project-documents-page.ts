import { renderProjectSidebar } from "../components/project-sidebar";
import { renderBadge, renderCard, renderEmptyState, renderPageIntro, renderStatList } from "../components/ui";

export function renderProjectDocumentsPage(): string {
  return `
    <section class="ui-page-grid ui-page-grid--wide-sidebar">
      ${renderProjectSidebar()}
      <div class="ui-stack">
        ${renderCard({
          tone: "accent",
          children: renderPageIntro({
            eyebrow: "Documents",
            title: "Project documents",
            description: "Search, browse, archive, and review only the documents that belong to the current project.",
            meta: [renderBadge("Scoped navigation", "brand"), renderBadge("Review aware", "warning")]
          })
        })}
        ${renderCard({
          children: `
            <div class="ui-stack">
              <div class="ui-split">
                <div>
                  <h3 class="ui-section-title" style="font-size:1.25rem">Document queue</h3>
                  <p class="ui-section-copy">A cleaner list surface keeps title, state, and next action aligned for future table-like views.</p>
                </div>
                ${renderBadge("0 listed")}
              </div>
              ${renderEmptyState({
                title: "No project documents found yet",
                description: "Create the first draft to establish an official documentation trail without losing the project context."
              })}
            </div>
          `
        })}
        ${renderStatList([
          { label: "Primary action", value: "Start a first draft for the current project." },
          { label: "List behavior", value: "Future rows should preserve hierarchy between title, status, and row actions." }
        ])}
      </div>
    </section>
  `;
}
