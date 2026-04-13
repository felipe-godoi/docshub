import { renderProjectSidebar } from "../components/project-sidebar";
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
    <section class="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
      <div class="space-y-6">
        <div class="panel p-8">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p class="mb-2 text-xs uppercase tracking-[0.3em] text-amber-300">Projects</p>
              <h2 class="text-2xl font-semibold">Project-scoped knowledge</h2>
              <p class="mt-3 max-w-2xl text-stone-300">
                Create isolated documentation spaces, keep each business domain separate, and manage the active list from one place.
              </p>
            </div>
            <button
              type="button"
              data-project-refresh
              class="rounded-full border border-amber-400/30 px-4 py-2 text-sm text-amber-100 transition hover:border-amber-300 hover:text-amber-50"
            >
              Refresh list
            </button>
          </div>
          <div class="mt-6 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5">
            <p class="text-sm text-amber-100">Delete actions archive a project out of the active list instead of permanently removing its history.</p>
          </div>
        </div>
        <div class="panel p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="text-lg font-semibold">${state.editingProjectId ? "Edit project" : "Create project"}</h3>
              <p class="mt-2 text-sm text-stone-300">
                ${state.editingProjectId ? "Update the project details and save the changes." : "No projects yet. Create the first project to unlock scoped navigation, search, and change submission."}
              </p>
            </div>
          </div>
          ${state.formError ? `<p class="mt-4 rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">${escapeHtml(state.formError)}</p>` : ""}
          ${state.notice ? `<p class="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">${escapeHtml(state.notice)}</p>` : ""}
          <form class="mt-6 grid gap-4" data-project-form aria-label="Project form">
            <label class="grid gap-2 text-sm text-stone-200">
              <span>Project name</span>
              <input
                name="name"
                value="${escapeAttribute(state.formValues.name)}"
                class="rounded-2xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-50 outline-none transition focus:border-amber-300"
                placeholder="Platform Docs"
                required
              />
            </label>
            <label class="grid gap-2 text-sm text-stone-200">
              <span>Project slug</span>
              <input
                name="slug"
                value="${escapeAttribute(state.formValues.slug)}"
                class="rounded-2xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-50 outline-none transition focus:border-amber-300"
                placeholder="platform-docs"
                required
              />
            </label>
            <label class="grid gap-2 text-sm text-stone-200">
              <span>Description</span>
              <textarea
                name="description"
                rows="4"
                class="rounded-2xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-50 outline-none transition focus:border-amber-300"
                placeholder="Short project context for contributors and reviewers."
              >${escapeHtml(state.formValues.description)}</textarea>
            </label>
            <div class="flex flex-wrap gap-3">
              <button
                type="submit"
                class="rounded-full bg-amber-300 px-5 py-3 text-sm font-medium text-stone-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-70"
                ${state.saving ? "disabled" : ""}
              >
                ${submitLabel}
              </button>
              ${
                state.editingProjectId
                  ? `<button type="button" data-project-cancel class="rounded-full border border-stone-700 px-5 py-3 text-sm text-stone-200 transition hover:border-stone-500">Cancel edit</button>`
                  : ""
              }
            </div>
          </form>
        </div>
        <div class="panel p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="text-lg font-semibold">Active projects</h3>
              <p class="mt-2 text-sm text-stone-300">List, edit, and archive the project scopes currently available to the workspace.</p>
            </div>
            <span class="rounded-full border border-stone-700 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-300">
              ${state.loading ? "Loading" : `${state.projects.length} listed`}
            </span>
          </div>
          ${state.pageError ? `<p class="mt-4 rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">${escapeHtml(state.pageError)}</p>` : ""}
          <div class="mt-6 space-y-4">
            ${renderProjectsList(state, editingProject)}
          </div>
        </div>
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
    return `
      <div class="rounded-3xl border border-stone-800 bg-stone-950/60 p-5 text-sm text-stone-300">
        Loading active projects...
      </div>
    `;
  }

  if (state.projects.length === 0) {
    return `
      <div class="rounded-3xl border border-dashed border-stone-700 p-6 text-sm text-stone-300">
        No projects yet. Create the first project to unlock scoped navigation, search, and change submission.
      </div>
    `;
  }

  return state.projects
    .map((project) => {
      const isEditing = editingProject?.id === project.id;
      const isDeleting = state.deletingProjectId === project.id;

      return `
        <article class="rounded-3xl border ${isEditing ? "border-amber-300/50 bg-amber-400/10" : "border-stone-800 bg-stone-950/60"} p-5">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="text-lg font-semibold text-stone-50">${escapeHtml(project.name)}</h4>
                <span class="rounded-full border border-stone-700 px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-stone-300">${escapeHtml(project.status)}</span>
              </div>
              <p class="text-sm text-stone-400">${escapeHtml(project.slug)}</p>
              <p class="max-w-2xl text-sm text-stone-300">${escapeHtml(project.description || "No description provided yet.")}</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <button
                type="button"
                data-project-edit="${project.id}"
                class="rounded-full border border-cyan-400/30 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-300"
              >
                ${isEditing ? "Editing" : "Edit"}
              </button>
              <button
                type="button"
                data-project-delete="${project.id}"
                class="rounded-full border border-rose-400/30 px-4 py-2 text-sm text-rose-100 transition hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
                ${isDeleting ? "disabled" : ""}
              >
                ${isDeleting ? "Removing..." : "Remove from active list"}
              </button>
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
