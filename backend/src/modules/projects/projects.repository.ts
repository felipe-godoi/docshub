import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { ensureSystemUser, SYSTEM_USER_ID } from "../../database/system-user";

@Injectable()
export class ProjectsRepository {
  constructor(private readonly prisma: PrismaService) {}

  listProjects() {
    return this.prisma.project.findMany({
      where: { status: "ACTIVE" },
      orderBy: { name: "asc" }
    });
  }

  findActiveProjectById(projectId: string) {
    return this.prisma.project.findFirst({
      where: {
        id: projectId,
        status: "ACTIVE"
      }
    });
  }

  findActiveProjectBySlug(slug: string, excludeProjectId?: string) {
    return this.prisma.project.findFirst({
      where: {
        slug,
        status: "ACTIVE",
        ...(excludeProjectId
          ? {
              id: {
                not: excludeProjectId
              }
            }
          : {})
      }
    });
  }

  async createProject(data: { slug: string; name: string; description?: string }) {
    await ensureSystemUser(this.prisma);

    return this.prisma.project.create({
      data: {
        ...data,
        createdBy: SYSTEM_USER_ID
      }
    });
  }

  updateProject(projectId: string, data: { slug?: string; name?: string; description?: string }) {
    return this.prisma.project.update({
      where: { id: projectId },
      data
    });
  }

  archiveProject(projectId: string) {
    return this.prisma.project.update({
      where: { id: projectId },
      data: { status: "ARCHIVED" }
    });
  }
}
