import { renderBadge, renderCard, renderStatList } from "./ui";

interface ProjectSidebarOptions {
  projectCount?: number;
  editingProjectName?: string | null;
}

export function renderProjectSidebar(options: ProjectSidebarOptions = {}): string {
  const projectLabel =
    options.projectCount === undefined
      ? "Loading active scope"
      : `${options.projectCount} active project${options.projectCount === 1 ? "" : "s"}`;
  const editingLabel = options.editingProjectName
    ? `Editing ${options.editingProjectName}`
    : "Choose a project to edit or archive from the active list.";

  return renderCard({
    tone: "soft",
    tag: "aside",
    children: `
      <p class="ui-eyebrow">Project Scope</p>
      <h3 class="ui-section-title" style="font-size:1.25rem">Membership guardrails</h3>
      <p class="ui-section-copy">${projectLabel}</p>
      <div class="ui-meta-cluster">
        ${renderBadge("Scoped access", "brand")}
        ${renderBadge("Archive-safe", "success")}
      </div>
      <div class="ui-stack" style="margin-top:1rem">
        ${renderStatList([
          { label: "Readers", value: "Browse approved knowledge without changing drafts." },
          { label: "Collaborators", value: "Author changes and submit content for review." },
          { label: "Managers", value: "Coordinate membership and keep project boundaries intact." }
        ])}
        <div class="ui-banner ui-banner--info">${editingLabel}</div>
      </div>
    `
  });
}
