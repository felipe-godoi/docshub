import { renderDocumentEditorForm } from "../components/document-editor-form";

export function renderDocumentEditorPage(): string {
  return `
    <section class="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
      <div class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-cyan-300">Authoring</p>
        <h2 class="text-2xl font-semibold">Document editor</h2>
        <div class="mt-6">${renderDocumentEditorForm()}</div>
      </div>
      <aside class="panel p-8">
        <h3 class="text-lg font-semibold">Submission checklist</h3>
        <ul class="mt-4 space-y-3 text-sm text-stone-300">
          <li>Keep the slug stable inside the project scope.</li>
          <li>Summarize the change so reviewers can approve faster.</li>
          <li>Submit only when the Markdown body is ready for editorial review.</li>
        </ul>
      </aside>
    </section>
  `;
}
