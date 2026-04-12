export type AppRoute =
  | "projects"
  | "documents"
  | "reviewQueue"
  | "documentReader"
  | "documentEditor"
  | "aiContext";

export interface RouteState {
  route: AppRoute;
  projectId?: string;
  documentId?: string;
}

export function parseRoute(hash: string): RouteState {
  const cleanHash = hash.replace(/^#/, "") || "projects";
  const [route, projectId, documentId] = cleanHash.split("/");

  switch (route) {
    case "review-queue":
      return { route: "reviewQueue" };
    case "documents":
      return { route: "documents", projectId };
    case "reader":
      return { route: "documentReader", documentId };
    case "editor":
      return { route: "documentEditor", documentId, projectId };
    case "ai-context":
      return { route: "aiContext", projectId };
    case "projects":
    default:
      return { route: "projects" };
  }
}

export function navigateTo(nextHash: string): void {
  window.location.hash = nextHash;
}

