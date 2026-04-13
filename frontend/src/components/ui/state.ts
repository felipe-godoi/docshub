interface EmptyStateOptions {
  title: string;
  description: string;
}

interface StatItem {
  label: string;
  value: string;
}

export function renderEmptyState({ title, description }: EmptyStateOptions): string {
  return `
    <div class="ui-state">
      <p class="ui-state__title">${title}</p>
      <p class="ui-state__copy">${description}</p>
    </div>
  `;
}

export function renderLoadingState(message: string): string {
  return `
    <div class="ui-state">
      <p class="ui-state__title">Loading</p>
      <p class="ui-state__copy">${message}</p>
    </div>
  `;
}

export function renderStatList(items: StatItem[]): string {
  return `
    <div class="ui-stat-list">
      ${items
        .map(
          (item) => `
            <div class="ui-stat">
              <span class="ui-stat__label">${item.label}</span>
              <span class="ui-stat__value">${item.value}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}
