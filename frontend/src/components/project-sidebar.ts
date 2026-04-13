interface ProjectSidebarOptions {
  projectCount?: number;
  editingProjectName?: string | null;
}

export function renderProjectSidebar(options: ProjectSidebarOptions = {}): string {
  const projectLabel =
    options.projectCount === undefined
      ? "Loading projects..."
      : `${options.projectCount} active project${options.projectCount === 1 ? "" : "s"}`;
  const editingLabel = options.editingProjectName
    ? `Editing: ${options.editingProjectName}`
    : "Choose a project to edit or archive from the active list.";

  return `
    <aside class="panel p-6">
      <p class="text-xs uppercase tracking-[0.3em] text-cyan-300">Project Scope</p>
      <h3 class="mt-3 text-lg font-semibold text-stone-50">Membership guardrails</h3>
      <p class="mt-3 text-sm text-cyan-100">${projectLabel}</p>
      <ul class="mt-4 space-y-3 text-sm text-stone-300">
        <li>Readers can browse official knowledge without editing project drafts.</li>
        <li>Collaborators can author drafts and submit change requests for review.</li>
        <li>Managers coordinate members and keep each project boundary isolated.</li>
      </ul>
      <div class="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
        ${editingLabel}
      </div>
    </aside>
  `;
}
