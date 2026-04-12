import { Injectable } from "@nestjs/common";
import { ProjectMembershipsRepository } from "./project-memberships.repository";
import { ProjectsRepository } from "./projects.repository";

export interface CreateProjectInput {
  slug: string;
  name: string;
  description?: string;
}

export interface CreateProjectMembershipInput {
  userId: string;
  projectRole: "reader" | "collaborator" | "manager";
}

@Injectable()
export class ProjectsService {
  constructor(
    private readonly projectsRepository: ProjectsRepository,
    private readonly projectMembershipsRepository: ProjectMembershipsRepository
  ) {}

  listProjects() {
    return this.projectsRepository.listProjects();
  }

  createProject(data: CreateProjectInput) {
    return this.projectsRepository.createProject({
      ...data,
      slug: data.slug.trim().toLowerCase()
    });
  }

  listProjectMemberships(projectId: string) {
    return this.projectMembershipsRepository.listProjectMembers(projectId);
  }

  createProjectMembership(projectId: string, data: CreateProjectMembershipInput) {
    return this.projectMembershipsRepository.createProjectMembership(
      projectId,
      data.userId,
      data.projectRole.toUpperCase() as "READER" | "COLLABORATOR" | "MANAGER"
    );
  }
}
