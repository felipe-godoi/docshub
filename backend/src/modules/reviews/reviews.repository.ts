import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service";
import { ReviewDecision } from "@prisma/client";

@Injectable()
export class ReviewsRepository {
  constructor(private readonly prisma: PrismaService) {}

  createReview(changeRequestId: string, reviewerId: string, decision: "approve" | "reject" | "request_changes", comment?: string) {
    const reviewDecisionMap: Record<"approve" | "reject" | "request_changes", ReviewDecision> = {
      approve: ReviewDecision.APPROVE,
      reject: ReviewDecision.REJECT,
      request_changes: ReviewDecision.REQUEST_CHANGES
    };

    return this.prisma.editorialReview.create({
      data: {
        changeRequestId,
        reviewerId,
        decision: reviewDecisionMap[decision],
        comment,
        reviewedAt: new Date()
      }
    });
  }
}
