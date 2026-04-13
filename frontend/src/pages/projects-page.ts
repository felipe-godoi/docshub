import { renderProjectSidebar } from "../components/project-sidebar";
import {
  renderActionGroup,
  renderBadge,
  renderButton,
  renderCard,
  renderEmptyState,
  renderFeedbackBanner,
  renderLoadingState,
  renderPageIntro,
  renderTextField,
  renderTextareaField
} from "../components/ui";
import {
  createProject,
  deleteProject,
  listProjects,
  type ProjectSummary,
  updateProject
} from "../services/projects-api";

interface ProjectsPageState {
  projects: ProjectSummary[];
  loading: boolean;
  saving: boolean;
  deletingProjectId: string | null;
  editingProjectId: string | null;
  formError: string | null;
  pageError: string | null;
  notice: string | null;
  formValues: {
    slug: string;
    name: string;
    description: string;
  };
}

const initialState: ProjectsPageState = {
  projects: [],
  loading: true,
  saving: false,
  deletingProjectId: null,
  editingProjectId: null,
  formError: null,
  pageError: null,
  notice: null,
  formValues: {
    slug: "",
    name: "",
    description: ""
  }
};

export function renderProjectsPage(): string {
  return `
    <div id="projects-page-root">${renderProjectsPageContent(initialState)}</div>
  `;
}

export async function mountProjectsPage(root: ParentNode): Promise<void> {
  const pageRoot = root.querySelector<HTMLElement>("#projects-page-root");

  if (!pageRoot) {
    return;
  }

  const state: ProjectsPageState = structuredClone(initialState);

  const render = () => {
    pageRoot.innerHTML = renderProjectsPageContent(state);
    bindEvents();
  };

  const loadProjects = async () => {
    state.loading = true;
    state.pageError = null;
    render();

    try {
      state.projects = await listProjects();
    } catch (error) {
      state.pageError = getErrorMessage(error);
    } finally {
      state.loading = false;
      render();
    }
  };

  const resetForm = () => {
    state.editingProjectId = null;
    state.formValues = {
      slug: "",
      name: "",
      description: ""
    };
  };

  const startEditing = (projectId: string) => {
    const project = state.projects.find((candidate) => candidate.id === projectId);

    if (!project) {
      state.pageError = "Project not found";
      render();
      return;
    }

    state.editingProjectId = project.id;
    state.formError = null;
    state.notice = null;
    state.formValues = {
      slug: project.slug,
      name: project.name,
      description: project.description ?? ""
    };
    render();
  };

  const saveProject = async (form: HTMLFormElement) => {
    const formData = new FormData(form);
    const payload = {
      slug: String(formData.get("slug") ?? ""),
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? "")
    };

    state.saving = true;
    state.formError = null;
    state.notice = null;
    render();

    try {
      const savedProject = state.editingProjectId
        ? await updateProject(state.editingProjectId, payload)
        : await createProject(payload);
      const nextProjects = state.projects.filter((project) => project.id !== savedProject.id);

      nextProjects.push(savedProject);
      state.projects = sortProjects(nextProjects);
      state.notice = state.editingProjectId ? "Project updated successfully." : "Project created successfully.";
      resetForm();
    } catch (error) {
      state.formError = getErrorMessage(error);
      state.formValues = payload;
    } finally {
      state.saving = false;
      render();
    }
  };

  const removeProject = async (projectId: string) => {
    const project = state.projects.find((candidate) => candidate.id === projectId);

    if (!project) {
      state.pageError = "Project not found";
      render();
      return;
    }

    const confirmed = window.confirm(`Archive project "${project.name}" from the active list?`);

    if (!confirmed) {
      return;
    }

    state.deletingProjectId = projectId;
    state.pageError = null;
    state.notice = null;
    render();

    try {
      await deleteProject(projectId);
      state.projects = state.projects.filter((candidate) => candidate.id !== projectId);
      if (state.editingProjectId === projectId) {
        resetForm();
      }
      state.notice = "Project removed from the active list.";
    } catch (error) {
      state.pageError = getErrorMessage(error);
    } finally {
      state.deletingProjectId = null;
      render();
    }
  };

  const bindEvents = () => {
    const form = pageRoot.querySelector<HTMLFormElement>("[data-project-form]");
    const cancelButton = pageRoot.querySelector<HTMLButtonElement>("[data-project-cancel]");
    const refreshButton = pageRoot.querySelector<HTMLButtonElement>("[data-project-refresh]");
    const editButtons = pageRoot.querySelectorAll<HTMLButtonElement>("[data-project-edit]");
    const deleteButtons = pageRoot.querySelectorAll<HTMLButtonElement>("[data-project-delete]");

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      void saveProject(form);
    });

    cancelButton?.addEventListener("click", () => {
      state.formError = null;
      state.notice = null;
      resetForm();
      render();
    });

    refreshButton?.addEventListener("click", () => {
      void loadProjects();
    });

    editButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const projectId = button.dataset.projectEdit;

        if (projectId) {
          startEditing(projectId);
        }
      });
    });

    deleteButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const projectId = button.dataset.projectDelete;

        if (projectId) {
          void removeProject(projectId);
        }
      });
    });
  };

  render();
  await loadProjects();
}

function renderProjectsPageContent(state: ProjectsPageState): string {
  const editingProject = state.projects.find((project) => project.id === state.editingProjectId) ?? null;
  const submitLabel = state.saving
    ? "Saving..."
    : state.editingProjectId
      ? "Save changes"
      : "Create project";

  return `
    <section class="ui-page-grid ui-page-grid--two">
      <div class="ui-stack">
        ${renderCard({
          tone: "accent",
          children: `
            ${renderPageIntro({
              eyebrow: "Projects",
              title: "Project-scoped knowledge",
              description: "Create isolated documentation spaces, keep each business domain separate, and manage the active list from one place.",
              meta: [renderBadge("Archive-safe", "success"), renderBadge("Shared hierarchy", "brand")],
              actions: renderButton({
                label: "Refresh list",
                variant: "secondary",
                attrs: "data-project-refresh"
              })
            })}
            <div style="margin-top:1.25rem">
              ${renderFeedbackBanner("Delete actions archive a project out of the active list instead of permanently removing its history.", "warning")}
            </div>
          `
        })}
        ${renderCard({
          children: `
            ${renderPageIntro({
              eyebrow: state.editingProjectId ? "Editing" : "Create",
              title: state.editingProjectId ? "Edit project" : "Create project",
              description: state.editingProjectId
                ? "Update the project details and save the changes."
                : "No projects yet. Create the first project to unlock scoped navigation, search, and change submission."
            })}
            ${state.formError ? `<div style="margin-top:1rem">${renderFeedbackBanner(escapeHtml(state.formError), "error")}</div>` : ""}
            ${state.notice ? `<div style="margin-top:1rem">${renderFeedbackBanner(escapeHtml(state.notice), "success")}</div>` : ""}
            <form class="ui-form" style="margin-top:1.25rem" data-project-form aria-label="Project form">
              ${renderTextField({
                label: "Project name",
                hint: "Use the name contributors and reviewers already recognize.",
                name: "name",
                value: escapeAttribute(state.formValues.name),
                placeholder: "Platform Docs",
                required: true
              })}
              ${renderTextField({
                label: "Project slug",
                hint: "Keep the slug stable for scoped URLs and internal references.",
                name: "slug",
                value: escapeAttribute(state.formValues.slug),
                placeholder: "platform-docs",
                required: true
              })}
              ${renderTextareaField({
                label: "Description",
                hint: "Short project context for contributors and reviewers.",
                name: "description",
                value: escapeHtml(state.formValues.description),
                placeholder: "Short project context for contributors and reviewers.",
                rows: 4
              })}
              ${renderActionGroup(
                [
                  renderButton({
                    label: submitLabel,
                    type: "submit",
                    loading: state.saving,
                    attrs: state.saving ? "disabled" : ""
                  }),
                  state.editingProjectId
                    ? renderButton({
                        label: "Cancel edit",
                        variant: "ghost",
                        attrs: "data-project-cancel"
                      })
                    : ""
                ].join("")
              )}
            </form>
          `
        })}
        ${renderCard({
          children: `
            <div class="ui-split">
              <div>
                <p class="ui-eyebrow">Active projects</p>
                <h3 class="ui-section-title" style="font-size:1.25rem">Manage the active list</h3>
                <p class="ui-section-copy">List, edit, and archive the project scopes currently available to the workspace.</p>
              </div>
              ${renderBadge(state.loading ? "Loading" : `${state.projects.length} listed`)}
            </div>
            ${state.pageError ? `<div style="margin-top:1rem">${renderFeedbackBanner(escapeHtml(state.pageError), "error")}</div>` : ""}
            <div class="ui-stack" style="margin-top:1.25rem">
              ${renderProjectsList(state, editingProject)}
            </div>
          `
        })}
      </div>
      ${renderProjectSidebar({
        projectCount: state.loading ? undefined : state.projects.length,
        editingProjectName: editingProject?.name ?? null
      })}
    </section>
  `;
}

function renderProjectsList(state: ProjectsPageState, editingProject: ProjectSummary | null): string {
  if (state.loading) {
    return renderLoadingState("Loading active projects...");
  }

  if (state.projects.length === 0) {
    return renderEmptyState({
      title: "No projects yet",
      description: "Create the first project to unlock scoped navigation, search, and change submission."
    });
  }

  return state.projects
    .map((project) => {
      const isEditing = editingProject?.id === project.id;
      const isDeleting = state.deletingProjectId === project.id;

      return `
        <article class="ui-list-card ${isEditing ? "ui-list-card--selected" : ""}">
          <div class="ui-split">
            <div class="ui-stack" style="gap:0.45rem">
              <div class="ui-meta-cluster">
                ${renderBadge(project.status, isEditing ? "brand" : "neutral")}
                ${isEditing ? renderBadge("Currently editing", "warning") : ""}
              </div>
              <h4 class="ui-section-title" style="font-size:1.15rem">${escapeHtml(project.name)}</h4>
              <p class="ui-section-copy" style="margin-top:0">${escapeHtml(project.slug)}</p>
              <p class="ui-section-copy" style="margin-top:0.2rem">${escapeHtml(project.description || "No description provided yet.")}</p>
            </div>
            <div class="ui-list-card__actions">
              ${renderButton({
                label: isEditing ? "Editing" : "Edit",
                variant: "secondary",
                attrs: `data-project-edit="${project.id}"`
              })}
              ${renderButton({
                label: isDeleting ? "Removing..." : "Remove from active list",
                variant: "destructive",
                attrs: `data-project-delete="${project.id}" ${isDeleting ? "disabled" : ""}`,
                loading: isDeleting
              })}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function sortProjects(projects: ProjectSummary[]): ProjectSummary[] {
  return [...projects].sort((left, right) => left.name.localeCompare(right.name));
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unexpected error";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value);
}
