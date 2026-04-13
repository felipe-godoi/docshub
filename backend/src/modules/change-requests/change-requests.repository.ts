import { Injectable } from "@nestjs/common";
import { EditorialState, VersionSourceKind } from "@prisma/client";
import { PrismaService } from "../../database/prisma.service";
import { ensureSystemUser, SYSTEM_USER_ID } from "../../database/system-user";

@Injectable()
export class ChangeRequestsRepository {
  constructor(private readonly prisma: PrismaService) {}

  getById(changeRequestId: string) {
    return this.prisma.changeRequest.findUnique({
      where: { id: changeRequestId },
      include: {
        proposedVersion: true,
        reviews: true
      }
    });
  }

  async createAndSubmit(
    documentId: string,
    data: { title: string; summary?: string; bodyMarkdown: string }
  ) {
    await ensureSystemUser(this.prisma);

    const latestVersion = await this.prisma.documentVersion.findFirst({
      where: { documentId },
      orderBy: { versionNumber: "desc" }
    });

    const nextVersionNumber = (latestVersion?.versionNumber ?? 0) + 1;

    return this.prisma.changeRequest.create({
      data: {
        status: "SUBMITTED",
        submittedAt: new Date(),
        document: {
          connect: { id: documentId }
        },
        submitter: {
          connect: { id: SYSTEM_USER_ID }
        },
        ...(latestVersion?.editorialState === "PUBLISHED"
          ? {
              baseOfficialVersion: {
                connect: { id: latestVersion.id }
              }
            }
          : {}),
        proposedVersion: {
          create: {
            versionNumber: nextVersionNumber,
            sourceKind: VersionSourceKind.CHANGE_REQUEST,
            editorialState: EditorialState.SUBMITTED,
            title: data.title,
            summary: data.summary,
            bodyMarkdown: data.bodyMarkdown,
            document: {
              connect: { id: documentId }
            },
            creator: {
              connect: { id: SYSTEM_USER_ID }
            }
          }
        }
      },
      include: {
        proposedVersion: true,
        reviews: true
      }
    });
  }
}
