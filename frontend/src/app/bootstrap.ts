import { renderAppShell } from "../components/app-shell";
import { renderAiContextPage } from "../pages/ai-context-page";
import { renderDocumentEditorPage } from "../pages/document-editor-page";
import { renderDocumentReaderPage } from "../pages/document-reader-page";
import { renderProjectDocumentsPage } from "../pages/project-documents-page";
import { renderProjectsPage } from "../pages/projects-page";
import { renderReviewQueuePage } from "../pages/review-queue-page";
import { parseRoute } from "./router";

function renderCurrentRoute(): string {
  const routeState = parseRoute(window.location.hash);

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

function mount(): void {
  const root = document.querySelector<HTMLDivElement>("#app");

  if (!root) {
    throw new Error("App root was not found");
  }

  root.innerHTML = renderAppShell(renderCurrentRoute());
}

export async function bootstrapApplication(): Promise<void> {
  mount();
  window.addEventListener("hashchange", mount);
}
