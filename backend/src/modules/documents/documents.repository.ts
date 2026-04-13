import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { ensureSystemUser, SYSTEM_USER_ID } from "../../database/system-user";

@Injectable()
export class DocumentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findOfficialDocument(documentId: string) {
    return this.prisma.document.findUnique({
      where: { id: documentId },
      include: {
        currentOfficialVersion: true,
        versions: {
          orderBy: { versionNumber: "desc" }
        }
      }
    });
  }

  listProjectDocuments(projectId: string) {
    return this.prisma.document.findMany({
      where: { projectId },
      include: {
        currentOfficialVersion: true
      },
      orderBy: [{ updatedAt: "desc" }, { title: "asc" }]
    });
  }

  searchProjectDocuments(projectId: string, query: string) {
    if (!query.trim()) {
      return this.listProjectDocuments(projectId);
    }

    return this.prisma.document.findMany({
      where: {
        projectId,
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { summary: { contains: query, mode: "insensitive" } },
          { topic: { contains: query, mode: "insensitive" } }
        ]
      },
      orderBy: { updatedAt: "desc" }
    });
  }

  async createProjectDocument(
    projectId: string,
    data: { slug: string; title: string; summary?: string; topic?: string; bodyMarkdown: string }
  ) {
    await ensureSystemUser(this.prisma);

    return this.prisma.document.create({
      data: {
        projectId,
        slug: data.slug,
        title: data.title,
        summary: data.summary,
        topic: data.topic,
        createdBy: SYSTEM_USER_ID,
        versions: {
          create: {
            versionNumber: 1,
            sourceKind: "DRAFT",
            editorialState: "DRAFT",
            title: data.title,
            summary: data.summary,
            bodyMarkdown: data.bodyMarkdown,
            createdBy: SYSTEM_USER_ID
          }
        }
      },
      include: {
        versions: {
          orderBy: { versionNumber: "desc" }
        }
      }
    });
  }

  findDocumentById(documentId: string) {
    return this.prisma.document.findUnique({
      where: { id: documentId },
      include: {
        currentOfficialVersion: true,
        versions: {
          orderBy: { versionNumber: "desc" }
        }
      }
    });
  }

  getDocumentHistory(documentId: string) {
    return this.prisma.documentVersion.findMany({
      where: { documentId },
      orderBy: { versionNumber: "desc" }
    });
  }

  archiveDocument(documentId: string) {
    return this.prisma.document.update({
      where: { id: documentId },
      data: {
        status: "ARCHIVED",
        archivedAt: new Date()
      }
    });
  }

  updateAiReadiness(documentId: string, isAiReady: boolean) {
    return this.prisma.document.update({
      where: { id: documentId },
      data: { isAiReady }
    });
  }
}
