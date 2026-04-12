import { renderProjectSidebar } from "../components/project-sidebar";

export function renderProjectDocumentsPage(): string {
  return `
    <section class="grid gap-6 lg:grid-cols-[280px_1fr]">
      ${renderProjectSidebar()}
      <div class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-cyan-300">Documents</p>
        <h2 class="text-2xl font-semibold">Project documents</h2>
        <p class="mt-3 text-stone-300">Search, browse, archive, and review only the documents that belong to the current project.</p>
        <div class="mt-6 rounded-3xl border border-stone-700 p-5">
          <p class="text-sm text-stone-300">No project documents found yet. Create the first draft to establish an official documentation trail.</p>
        </div>
      </div>
    </section>
  `;
}
