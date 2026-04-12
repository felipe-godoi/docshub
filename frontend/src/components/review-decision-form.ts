export function renderReviewDecisionForm(): string {
  return `
    <form class="mt-6 space-y-4">
      <label class="block">
        <span class="mb-2 block text-sm text-stone-300">Decision</span>
        <select class="w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3">
          <option>approve</option>
          <option>reject</option>
          <option>request_changes</option>
        </select>
      </label>
      <label class="block">
        <span class="mb-2 block text-sm text-stone-300">Comment</span>
        <textarea class="h-32 w-full rounded-xl border border-stone-700 bg-stone-950 px-4 py-3"></textarea>
      </label>
      <button class="rounded-full bg-amber-300 px-4 py-2 font-medium text-stone-950">Submit review</button>
    </form>
  `;
}
