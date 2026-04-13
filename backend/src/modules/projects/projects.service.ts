import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { ProjectMembershipsRepository } from "./project-memberships.repository";
import { ProjectsRepository } from "./projects.repository";

export interface CreateProjectInput {
  slug: string;
  name: string;
  description?: string;
}

export interface UpdateProjectInput {
  slug?: string;
  name?: string;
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

  async createProject(data: CreateProjectInput) {
    const normalizedData = this.normalizeProjectInput(data);
    const projectWithSameSlug = await this.projectsRepository.findActiveProjectBySlug(normalizedData.slug);

    if (projectWithSameSlug) {
      throw new ConflictException("Project slug already exists");
    }

    return this.projectsRepository.createProject(normalizedData);
  }

  async updateProject(projectId: string, data: UpdateProjectInput) {
    const project = await this.projectsRepository.findActiveProjectById(projectId);

    if (!project) {
      throw new NotFoundException("Project not found");
    }

    const normalizedData = this.normalizeProjectInput(data);

    if (normalizedData.slug) {
      const projectWithSameSlug = await this.projectsRepository.findActiveProjectBySlug(
        normalizedData.slug,
        projectId
      );

      if (projectWithSameSlug) {
        throw new ConflictException("Project slug already exists");
      }
    }

    return this.projectsRepository.updateProject(projectId, normalizedData);
  }

  async archiveProject(projectId: string) {
    const project = await this.projectsRepository.findActiveProjectById(projectId);

    if (!project) {
      throw new NotFoundException("Project not found");
    }

    return this.projectsRepository.archiveProject(projectId);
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

  private normalizeProjectInput<T extends CreateProjectInput | UpdateProjectInput>(data: T): T {
    const normalizedData = { ...data };

    if ("slug" in normalizedData && typeof normalizedData.slug === "string") {
      normalizedData.slug = normalizedData.slug.trim().toLowerCase();
    }

    if ("name" in normalizedData && typeof normalizedData.name === "string") {
      normalizedData.name = normalizedData.name.trim();
    }

    if ("description" in normalizedData) {
      normalizedData.description =
        typeof normalizedData.description === "string" ? normalizedData.description.trim() : undefined;
    }

    return normalizedData;
  }
}
