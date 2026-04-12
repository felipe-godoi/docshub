import { renderReviewDecisionForm } from "../components/review-decision-form";

export function renderReviewQueuePage(): string {
  return `
    <section class="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div class="panel p-8">
        <p class="mb-2 text-xs uppercase tracking-[0.3em] text-amber-300">Editorial Review</p>
        <h2 class="text-2xl font-semibold">Review queue</h2>
        <p class="mt-3 text-stone-300">Chief editors can approve, reject, or request changes before publication.</p>
        ${renderReviewDecisionForm()}
      </div>
      <div class="panel p-8">
        <h3 class="text-lg font-medium">Queue metrics</h3>
        <ul class="mt-4 space-y-3 text-stone-300">
          <li>Pending reviews: 0</li>
          <li>Approved today: 0</li>
          <li>Rejected today: 0</li>
        </ul>
      </div>
    </section>
  `;
}
