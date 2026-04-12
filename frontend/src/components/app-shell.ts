export function renderAppShell(content: string): string {
  return `
    <div class="min-h-screen px-6 py-8">
      <header class="mx-auto mb-8 flex max-w-7xl items-center justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.4em] text-amber-300">DocsHub</p>
          <h1 class="text-3xl font-semibold text-stone-50">Official documentation workspace</h1>
        </div>
        <nav class="flex gap-3 text-sm text-stone-300">
          <a href="#projects" class="rounded-full border border-stone-700 px-4 py-2 hover:border-amber-300">Projects</a>
          <a href="#review-queue" class="rounded-full border border-stone-700 px-4 py-2 hover:border-amber-300">Review Queue</a>
          <a href="#ai-context" class="rounded-full border border-stone-700 px-4 py-2 hover:border-amber-300">AI Context</a>
        </nav>
      </header>
      <main class="mx-auto max-w-7xl">${content}</main>
    </div>
  `;
}

