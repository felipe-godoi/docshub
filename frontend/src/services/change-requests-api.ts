import { apiRequest } from "./api-client";

export interface ChangeRequestDetail {
  id: string;
  documentId: string;
  status: string;
  proposedVersion: {
    id: string;
    versionNumber: number;
    title: string;
    summary?: string | null;
    bodyMarkdown: string;
  };
  reviews: Array<{
    id: string;
    decision: string;
    comment?: string | null;
  }>;
}

export interface SubmitChangeRequestInput {
  title: string;
  summary?: string;
  bodyMarkdown: string;
}

export function getChangeRequest(changeRequestId: string): Promise<ChangeRequestDetail> {
  return apiRequest<ChangeRequestDetail>(`/change-requests/${changeRequestId}`);
}

export function submitChangeRequest(documentId: string, input: SubmitChangeRequestInput): Promise<ChangeRequestDetail> {
  return apiRequest<ChangeRequestDetail>(`/documents/${documentId}/change-requests`, {
    method: "POST",
    body: input
  });
}
