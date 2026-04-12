export interface DocumentVersionSummary {
  id: string;
  versionNumber: number;
  editorialState: string;
}

export const documentReaderStore = {
  officialDocumentId: undefined as string | undefined,
  history: [] as DocumentVersionSummary[]
};

