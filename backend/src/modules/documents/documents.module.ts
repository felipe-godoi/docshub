import { Module } from "@nestjs/common";
import { DocumentsController, ProjectDocumentsController } from "./documents.controller";
import { DocumentsService } from "./documents.service";
import { DocumentsRepository } from "./documents.repository";
import { PublicationService } from "./publication.service";
import { DocumentAiReadinessService } from "./document-ai-readiness.service";

@Module({
  controllers: [DocumentsController, ProjectDocumentsController],
  providers: [DocumentsService, DocumentsRepository, PublicationService, DocumentAiReadinessService],
  exports: [DocumentsService]
})
export class DocumentsModule {}
