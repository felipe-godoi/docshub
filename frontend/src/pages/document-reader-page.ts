import { renderVersionHistoryPanel } from "../components/version-history-panel";

export function renderDocumentReaderPage(): string {
  return `
    <section class="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <article class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-emerald-300">Official Version</p>
        <h2 class="text-2xl font-semibold">Selected document</h2>
        <p class="mt-4 text-stone-300">Approved documentation content will appear here.</p>
        <div class="mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm text-emerald-100">
          AI readiness can only be enabled after this document has an approved official version.
        </div>
      </article>
      <aside class="panel p-8">
        <h3 class="text-lg font-medium">Version history</h3>
        <div class="mt-4">${renderVersionHistoryPanel()}</div>
      </aside>
    </section>
  `;
}
