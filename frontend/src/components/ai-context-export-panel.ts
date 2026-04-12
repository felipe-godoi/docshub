export function renderAiContextExportPanel(): string {
  return `
    <div class="panel p-6">
      <h3 class="text-lg font-medium">AI export</h3>
      <p class="mt-3 text-stone-300">Export a JSON package containing only approved, AI-ready documentation.</p>
      <dl class="mt-4 grid gap-3 text-sm text-stone-300">
        <div class="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-4">
          <dt class="text-xs uppercase tracking-[0.3em] text-fuchsia-200">Includes</dt>
          <dd class="mt-2">Official version body, version metadata, project identity, and editorial traceability.</dd>
        </div>
        <div class="rounded-2xl border border-stone-700 p-4">
          <dt class="text-xs uppercase tracking-[0.3em] text-stone-400">Excludes</dt>
          <dd class="mt-2">Drafts, rejected proposals, and documents that are not explicitly marked AI-ready.</dd>
        </div>
      </dl>
      <button type="button" class="mt-4 rounded-full bg-fuchsia-300 px-4 py-2 font-medium text-stone-950">Export package</button>
    </div>
  `;
}
