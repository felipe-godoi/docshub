export interface ReviewQueueItem {
  id: string;
  documentTitle: string;
  status: "submitted" | "under_review" | "changes_requested";
}

export const reviewStore = {
  queue: [] as ReviewQueueItem[]
};

