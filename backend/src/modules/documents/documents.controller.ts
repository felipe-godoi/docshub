import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { z } from "zod";
import { DocumentsService } from "./documents.service";

const createDocumentSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().optional(),
  topic: z.string().optional(),
  bodyMarkdown: z.string().min(1)
});

const aiReadinessSchema = z.object({
  isAiReady: z.boolean()
});

@Controller("documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get(":documentId")
  getDocument(@Param("documentId") documentId: string) {
    return this.documentsService.getDocument(documentId);
  }

  @Get(":documentId/history")
  getDocumentHistory(@Param("documentId") documentId: string) {
    return this.documentsService.getDocumentHistory(documentId);
  }

  @Post(":documentId/archive")
  archiveDocument(@Param("documentId") documentId: string) {
    return this.documentsService.archiveDocument(documentId);
  }

  @Post(":documentId/ai-readiness")
  updateAiReadiness(@Param("documentId") documentId: string, @Body() body: unknown) {
    const input = aiReadinessSchema.parse(body);
    return this.documentsService.updateAiReadiness(documentId, input.isAiReady);
  }
}

@Controller("projects")
export class ProjectDocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get(":projectId/documents")
  listProjectDocuments(@Param("projectId") projectId: string) {
    return this.documentsService.listProjectDocuments(projectId);
  }

  @Post(":projectId/documents")
  createProjectDocument(@Param("projectId") projectId: string, @Body() body: unknown) {
    return this.documentsService.createProjectDocument(projectId, createDocumentSchema.parse(body));
  }

  @Get(":projectId/documents/search")
  searchProjectDocuments(@Param("projectId") projectId: string, @Query("q") query = "") {
    return this.documentsService.searchProjectDocuments(projectId, query);
  }
}
