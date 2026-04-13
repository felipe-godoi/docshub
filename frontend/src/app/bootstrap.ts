import { renderAppShell } from "../components/app-shell";
import { renderAiContextPage } from "../pages/ai-context-page";
import { renderDocumentEditorPage } from "../pages/document-editor-page";
import { renderDocumentReaderPage } from "../pages/document-reader-page";
import { renderProjectDocumentsPage } from "../pages/project-documents-page";
import { mountProjectsPage, renderProjectsPage } from "../pages/projects-page";
import { renderReviewQueuePage } from "../pages/review-queue-page";
import { parseRoute, type RouteState } from "./router";

function renderCurrentRoute(routeState: RouteState): string {
  switch (routeState.route) {
    case "reviewQueue":
      return renderReviewQueuePage();
    case "documentReader":
      return renderDocumentReaderPage();
    case "documentEditor":
      return renderDocumentEditorPage();
    case "aiContext":
      return renderAiContextPage();
    case "documents":
      return renderProjectDocumentsPage();
    case "projects":
    default:
      return renderProjectsPage();
  }
}

async function mount(): Promise<void> {
  const root = document.querySelector<HTMLDivElement>("#app");

  if (!root) {
    throw new Error("App root was not found");
  }

  const routeState = parseRoute(window.location.hash);

  root.innerHTML = renderAppShell(renderCurrentRoute(routeState), routeState);

  if (routeState.route === "projects") {
    await mountProjectsPage(root);
  }
}

export async function bootstrapApplication(): Promise<void> {
  await mount();
  window.addEventListener("hashchange", () => {
    void mount();
  });
}
