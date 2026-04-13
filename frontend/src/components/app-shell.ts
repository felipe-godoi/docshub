import type { RouteState } from "../app/router";
import { renderNavLink } from "./ui";

function getRouteMeta(routeState: RouteState): string {
  switch (routeState.route) {
    case "reviewQueue":
      return "Editorial decisions and publication quality stay in one queue.";
    case "documents":
      return "Project-bound content remains scoped without leaving the workspace.";
    case "documentReader":
      return "Approved content keeps its reading context and version clarity.";
    case "documentEditor":
      return "Authoring keeps guidance close to the work without crowding the page.";
    case "aiContext":
      return "AI export remains explicit, traceable, and isolated from drafts.";
    case "projects":
    default:
      return "A cleaner operating surface for documentation teams and reviewers.";
  }
}

export function renderAppShell(content: string, routeState: RouteState): string {
  return `
    <div class="app-shell">
      <div class="app-shell__inner">
        <header class="app-shell__header">
          <div class="app-shell__brand">
            <p class="app-shell__eyebrow">DocsHub Workspace</p>
            <h1 class="app-shell__title">Operational clarity for official documentation</h1>
            <p class="app-shell__meta">${getRouteMeta(routeState)}</p>
          </div>
          <nav class="app-shell__nav" aria-label="Primary navigation">
            ${renderNavLink({ href: "#projects", label: "Projects", route: "projects", activeRoute: routeState.route })}
            ${renderNavLink({ href: "#review-queue", label: "Review Queue", route: "reviewQueue", activeRoute: routeState.route })}
            ${renderNavLink({ href: "#ai-context", label: "AI Context", route: "aiContext", activeRoute: routeState.route })}
          </nav>
        </header>
        <main>${content}</main>
      </div>
    </div>
  `;
}
