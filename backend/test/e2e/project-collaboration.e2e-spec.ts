import { ChangeRequestsService } from "../../src/modules/change-requests/change-requests.service";
import { DocumentsService } from "../../src/modules/documents/documents.service";
import { ProjectMembershipsRepository } from "../../src/modules/projects/project-memberships.repository";
import { ProjectsRepository } from "../../src/modules/projects/projects.repository";
import { ProjectsService } from "../../src/modules/projects/projects.service";

describe("project collaboration e2e", () => {
  it("normalizes project creation and membership roles for project-scoped collaboration", async () => {
    const projectsRepository = {
      createProject: jest.fn().mockResolvedValue({ slug: "platform-docs" })
    } as unknown as ProjectsRepository;
    const membershipsRepository = {
      createProjectMembership: jest.fn().mockResolvedValue({ projectRole: "COLLABORATOR" }),
      listProjectMembers: jest.fn()
    } as unknown as ProjectMembershipsRepository;
    const service = new ProjectsService(projectsRepository, membershipsRepository);

    await service.createProject({ slug: " Platform-Docs ", name: "Platform Docs" });
    await service.createProjectMembership("project-1", {
      userId: "8ec9c0fe-5af6-4b95-aa0f-bce7717f2d16",
      projectRole: "collaborator"
    });

    expect(projectsRepository.createProject).toHaveBeenCalledWith({
      slug: "platform-docs",
      name: "Platform Docs"
    });
    expect(membershipsRepository.createProjectMembership).toHaveBeenCalledWith(
      "project-1",
      "8ec9c0fe-5af6-4b95-aa0f-bce7717f2d16",
      "COLLABORATOR"
    );
  });

  it("creates a draft document and submits a change request within the same project", async () => {
    const documentsRepository = {
      createProjectDocument: jest.fn().mockResolvedValue({ id: "doc-1", slug: "runbook" })
    };
    const aiReadinessService = {
      canBeMarkedAiReady: jest.fn()
    };
    const changeRequestsRepository = {
      createAndSubmit: jest.fn().mockResolvedValue({ id: "cr-1", status: "SUBMITTED" })
    };

    const documentsService = new DocumentsService(
      documentsRepository as never,
      aiReadinessService as never
    );
    const changeRequestsService = new ChangeRequestsService(changeRequestsRepository as never);

    await documentsService.createProjectDocument("project-1", {
      slug: " Runbook ",
      title: "Runbook",
      bodyMarkdown: "# Runbook"
    });
    const changeRequest = await changeRequestsService.createChangeRequest("doc-1", {
      title: "Runbook v2",
      bodyMarkdown: "# Updated"
    });

    expect(documentsRepository.createProjectDocument).toHaveBeenCalledWith("project-1", {
      slug: "runbook",
      title: "Runbook",
      bodyMarkdown: "# Runbook"
    });
    expect(changeRequestsRepository.createAndSubmit).toHaveBeenCalledWith("doc-1", {
      title: "Runbook v2",
      bodyMarkdown: "# Updated"
    });
    expect(changeRequest).toEqual({ id: "cr-1", status: "SUBMITTED" });
  });
});
