export function renderProjectsPage(): string {
  return `
    <section class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-amber-300">Projects</p>
        <h2 class="text-2xl font-semibold">Project-scoped knowledge</h2>
        <p class="mt-3 max-w-2xl text-stone-300">
          Create isolated documentation spaces, assign collaborators, and keep each business domain separate.
        </p>
        <div class="mt-6 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5">
          <p class="text-sm text-amber-100">Start by creating a project, then invite collaborators before opening document authoring.</p>
        </div>
      </div>
      <div class="panel p-8">
        <h3 class="text-lg font-semibold">Empty state</h3>
        <p class="mt-3 text-stone-300">No projects yet. Create the first project to unlock scoped navigation, search, and change submission.</p>
      </div>
    </section>
  `;
}
