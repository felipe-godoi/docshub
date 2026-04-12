import { apiRequest } from "./api-client";

export interface DocumentVersionSummary {
  id: string;
  versionNumber: number;
  editorialState: string;
  title: string;
  summary?: string | null;
  bodyMarkdown: string;
}

export interface DocumentDetail {
  id: string;
  projectId: string;
  slug: string;
  title: string;
  summary?: string | null;
  topic?: string | null;
  status: string;
  isAiReady: boolean;
  currentOfficialVersion?: DocumentVersionSummary | null;
  versions?: DocumentVersionSummary[];
}

export interface CreateDocumentInput {
  slug: string;
  title: string;
  summary?: string;
  topic?: string;
  bodyMarkdown: string;
}

export function getDocument(documentId: string): Promise<DocumentDetail> {
  return apiRequest<DocumentDetail>(`/documents/${documentId}`);
}

export function listProjectDocuments(projectId: string): Promise<DocumentDetail[]> {
  return apiRequest<DocumentDetail[]>(`/projects/${projectId}/documents`);
}

export function createProjectDocument(projectId: string, input: CreateDocumentInput): Promise<DocumentDetail> {
  return apiRequest<DocumentDetail>(`/projects/${projectId}/documents`, {
    method: "POST",
    body: input
  });
}

export function archiveDocument(documentId: string): Promise<DocumentDetail> {
  return apiRequest<DocumentDetail>(`/documents/${documentId}/archive`, {
    method: "POST"
  });
}

export function updateAiReadiness(documentId: string, isAiReady: boolean): Promise<DocumentDetail> {
  return apiRequest<DocumentDetail>(`/documents/${documentId}/ai-readiness`, {
    method: "POST",
    body: { isAiReady }
  });
}
