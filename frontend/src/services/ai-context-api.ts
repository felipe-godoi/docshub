import { apiRequest } from "./api-client";

export interface AiContextExportDocument {
  documentId: string;
  slug: string;
  title: string;
  summary?: string | null;
  topic?: string | null;
  versionNumber: number;
  exportedFromVersionId: string | null;
  bodyMarkdown: string;
}

export interface AiContextExportPayload {
  projectId: string;
  exportedAt: string;
  totalDocuments: number;
  project: {
    id: string;
    slug: string;
    name: string;
  } | null;
  documents: AiContextExportDocument[];
}

export function exportAiContext(projectId: string): Promise<AiContextExportPayload> {
  return apiRequest<AiContextExportPayload>(`/projects/${projectId}/ai-context/export`);
}
