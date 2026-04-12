export const aiContextStore = {
  selectedProjectId: undefined as string | undefined,
  latestExportedAt: undefined as string | undefined,
  latestDocumentCount: 0,
  registerExport(exportedAt: string, totalDocuments: number) {
    this.latestExportedAt = exportedAt;
    this.latestDocumentCount = totalDocuments;
  }
};
