import { apiRequest } from "./api-client";

export function reviewChangeRequest(changeRequestId: string, decision: string, comment?: string): Promise<unknown> {
  return apiRequest(`/change-requests/${changeRequestId}/review`, {
    method: "POST",
    body: { decision, comment }
  });
}

