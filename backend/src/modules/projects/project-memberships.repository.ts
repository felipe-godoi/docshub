import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";

@Injectable()
export class ProjectMembershipsRepository {
  constructor(private readonly prisma: PrismaService) {}

  listProjectMembers(projectId: string) {
    return this.prisma.projectMembership.findMany({
      where: { projectId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            globalRole: true,
            status: true
          }
        }
      },
      orderBy: { createdAt: "asc" }
    });
  }

  createProjectMembership(projectId: string, userId: string, projectRole: "READER" | "COLLABORATOR" | "MANAGER") {
    return this.prisma.projectMembership.create({
      data: {
        projectId,
        userId,
        projectRole
      }
    });
  }
}
