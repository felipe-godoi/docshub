export function renderDocumentEditorForm(): string {
  return `
    <form class="space-y-4" aria-label="Document editor form">
      <label class="block space-y-2">
        <span class="text-sm font-medium text-stone-200">Document title</span>
        <input class="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3" name="title" placeholder="Official API Guidelines" />
      </label>
      <label class="block space-y-2">
        <span class="text-sm font-medium text-stone-200">Summary</span>
        <input class="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3" name="summary" placeholder="Brief summary for reviewers and readers" />
      </label>
      <label class="block space-y-2">
        <span class="text-sm font-medium text-stone-200">Markdown body</span>
        <textarea class="h-80 w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3" name="bodyMarkdown" placeholder="## Context&#10;&#10;Write Markdown content here"></textarea>
      </label>
      <div class="flex flex-wrap gap-3">
        <button type="button" class="rounded-full border border-stone-600 px-4 py-2 font-medium text-stone-200">Save draft</button>
        <button type="submit" class="rounded-full bg-cyan-300 px-4 py-2 font-medium text-stone-950">Submit for review</button>
      </div>
    </form>
  `;
}
