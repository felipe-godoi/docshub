import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";

@Injectable()
export class AiContextRepository {
  constructor(private readonly prisma: PrismaService) {}

  getProjectAiExport(projectId: string) {
    return this.prisma.document.findMany({
      where: {
        projectId,
        status: "PUBLISHED",
        isAiReady: true
      },
      include: {
        currentOfficialVersion: true,
        project: true
      }
    });
  }
}

