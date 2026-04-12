import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { DocumentAiReadinessService } from "./document-ai-readiness.service";
import { DocumentsRepository } from "./documents.repository";

export interface CreateProjectDocumentInput {
  slug: string;
  title: string;
  summary?: string;
  topic?: string;
  bodyMarkdown: string;
}

@Injectable()
export class DocumentsService {
  constructor(
    private readonly documentsRepository: DocumentsRepository,
    private readonly documentAiReadinessService: DocumentAiReadinessService
  ) {}

  async getDocument(documentId: string) {
    const document = await this.documentsRepository.findOfficialDocument(documentId);

    if (!document) {
      throw new NotFoundException("Document not found");
    }

    return document;
  }

  listProjectDocuments(projectId: string) {
    return this.documentsRepository.listProjectDocuments(projectId);
  }

  createProjectDocument(projectId: string, data: CreateProjectDocumentInput) {
    return this.documentsRepository.createProjectDocument(projectId, {
      ...data,
      slug: data.slug.trim().toLowerCase()
    });
  }

  searchProjectDocuments(projectId: string, query: string) {
    return this.documentsRepository.searchProjectDocuments(projectId, query.trim());
  }

  getDocumentHistory(documentId: string) {
    return this.documentsRepository.getDocumentHistory(documentId);
  }

  archiveDocument(documentId: string) {
    return this.documentsRepository.archiveDocument(documentId);
  }

  async updateAiReadiness(documentId: string, isAiReady: boolean) {
    if (!isAiReady) {
      return this.documentsRepository.updateAiReadiness(documentId, false);
    }

    const document = await this.documentsRepository.findDocumentById(documentId);

    if (!document) {
      throw new NotFoundException("Document not found");
    }

    const canBeMarkedAiReady = this.documentAiReadinessService.canBeMarkedAiReady(
      document.status === "PUBLISHED" && document.currentOfficialVersion !== null
    );

    if (!canBeMarkedAiReady) {
      throw new BadRequestException("Only published documents with an official version can be marked as AI-ready");
    }

    return this.documentsRepository.updateAiReadiness(documentId, isAiReady);
  }
}
