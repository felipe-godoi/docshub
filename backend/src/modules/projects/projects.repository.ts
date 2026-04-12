import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";

const SYSTEM_USER_ID = "00000000-0000-0000-0000-000000000001";

@Injectable()
export class ProjectsRepository {
  constructor(private readonly prisma: PrismaService) {}

  listProjects() {
    return this.prisma.project.findMany({ orderBy: { name: "asc" } });
  }

  createProject(data: { slug: string; name: string; description?: string }) {
    return this.prisma.project.create({
      data: {
        ...data,
        createdBy: SYSTEM_USER_ID
      }
    });
  }
}
