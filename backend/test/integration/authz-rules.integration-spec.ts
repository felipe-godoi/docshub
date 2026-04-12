import { BadRequestException } from "@nestjs/common";
import { DocumentAiReadinessService } from "../../src/modules/documents/document-ai-readiness.service";
import { DocumentsService } from "../../src/modules/documents/documents.service";

describe("authorization integration", () => {
  it("allows AI readiness only when the document is published", () => {
    const service = new DocumentAiReadinessService();

    expect(service.canBeMarkedAiReady(true)).toBe(true);
    expect(service.canBeMarkedAiReady(false)).toBe(false);
  });

  it("rejects AI-ready activation for drafts without an official version", async () => {
    const documentsRepository = {
      findDocumentById: jest.fn().mockResolvedValue({
        id: "doc-1",
        status: "DRAFTING",
        currentOfficialVersion: null
      }),
      updateAiReadiness: jest.fn()
    };
    const service = new DocumentsService(documentsRepository as never, new DocumentAiReadinessService());

    await expect(service.updateAiReadiness("doc-1", true)).rejects.toBeInstanceOf(BadRequestException);
    expect(documentsRepository.updateAiReadiness).not.toHaveBeenCalled();
  });
});
