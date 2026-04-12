import { renderAiContextExportPanel } from "../components/ai-context-export-panel";

export function renderAiContextPage(): string {
  return `
    <section class="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-fuchsia-300">AI Context</p>
        <h2 class="text-2xl font-semibold">Trusted context export</h2>
        <p class="mt-4 text-stone-300">Only approved, AI-ready documents should be exported for downstream systems.</p>
        <div class="mt-6 rounded-3xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-5 text-sm text-fuchsia-100">
          Teams can flag official content for AI usage without exposing drafts or rejected editorial work.
        </div>
      </div>
      ${renderAiContextExportPanel()}
    </section>
  `;
}
