import { ProjectsController } from "../../src/modules/projects/projects.controller";
import { ProjectDocumentsController } from "../../src/modules/documents/documents.controller";

describe("validation integration", () => {
  it("rejects invalid membership payloads at the controller edge", () => {
    const controller = new ProjectsController({
      listProjects: jest.fn(),
      createProject: jest.fn(),
      listProjectMemberships: jest.fn(),
      createProjectMembership: jest.fn()
    } as never);

    expect(() =>
      controller.createProjectMembership("project-1", {
        userId: "not-a-uuid",
        projectRole: "reader"
      })
    ).toThrow();
  });

  it("rejects document creation without markdown content", () => {
    const controller = new ProjectDocumentsController({
      listProjectDocuments: jest.fn(),
      createProjectDocument: jest.fn(),
      searchProjectDocuments: jest.fn()
    } as never);

    expect(() =>
      controller.createProjectDocument("project-1", {
        slug: "guide",
        title: "Guide",
        bodyMarkdown: ""
      })
    ).toThrow();
  });
});
