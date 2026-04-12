import { AiContextExportMapper } from "../../src/modules/ai-context/ai-context-export.mapper";
import { AiContextService } from "../../src/modules/ai-context/ai-context.service";

describe("ai context export e2e", () => {
  it("exports only approved AI-ready documents with project metadata", async () => {
    const repository = {
      getProjectAiExport: jest.fn().mockResolvedValue([
        {
          id: "doc-1",
          slug: "platform-guide",
          title: "Platform Guide",
          summary: "Official guidance",
          topic: "platform",
          currentOfficialVersion: {
            id: "ver-2",
            versionNumber: 2,
            bodyMarkdown: "# Official"
          },
          project: {
            id: "project-1",
            slug: "platform",
            name: "Platform"
          }
        }
      ])
    };
    const service = new AiContextService(repository as never, new AiContextExportMapper());

    const payload = await service.exportProjectContext("project-1");

    expect(repository.getProjectAiExport).toHaveBeenCalledWith("project-1");
    expect(payload.projectId).toBe("project-1");
    expect(payload.totalDocuments).toBe(1);
    expect(payload.documents[0]).toMatchObject({
      documentId: "doc-1",
      exportedFromVersionId: "ver-2",
      versionNumber: 2
    });
  });
});
