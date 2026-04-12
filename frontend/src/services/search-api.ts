import { apiRequest } from "./api-client";

export interface SearchDocumentResult {
  id: string;
  slug: string;
  title: string;
  summary?: string | null;
  topic?: string | null;
  status: string;
  isAiReady: boolean;
}

export function searchProjectDocuments(projectId: string, query: string): Promise<SearchDocumentResult[]> {
  const params = new URLSearchParams({ q: query });
  return apiRequest<SearchDocumentResult[]>(`/projects/${projectId}/documents/search?${params.toString()}`);
}
