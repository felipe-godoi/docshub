import { Injectable } from "@nestjs/common";

interface ProjectDocumentRecord {
  id: string;
  slug: string;
  title: string;
  summary?: string | null;
  topic?: string | null;
  currentOfficialVersion?: {
    id: string;
    versionNumber: number;
    bodyMarkdown: string;
    createdAt?: Date | string;
  } | null;
  project?: {
    id: string;
    slug: string;
    name: string;
  } | null;
}

@Injectable()
export class AiContextExportMapper {
  map(projectDocuments: ProjectDocumentRecord[]) {
    const project = projectDocuments[0]?.project ?? null;

    return {
      project,
      exportedAt: new Date().toISOString(),
      totalDocuments: projectDocuments.length,
      documents: projectDocuments.map((document) => ({
        documentId: document.id,
        slug: document.slug,
        title: document.title,
        summary: document.summary ?? null,
        versionNumber: document.currentOfficialVersion?.versionNumber ?? 0,
        topic: document.topic,
        exportedFromVersionId: document.currentOfficialVersion?.id ?? null,
        bodyMarkdown: document.currentOfficialVersion?.bodyMarkdown ?? ""
      }))
    };
  }
}
