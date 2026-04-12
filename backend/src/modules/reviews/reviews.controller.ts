import { Body, Controller, Param, Post } from "@nestjs/common";
import { z } from "zod";
import { ReviewsService } from "./reviews.service";

const reviewSchema = z.object({
  decision: z.enum(["approve", "reject", "request_changes"]),
  comment: z.string().optional()
});

@Controller("change-requests")
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post(":changeRequestId/review")
  reviewChangeRequest(@Param("changeRequestId") changeRequestId: string, @Body() body: unknown) {
    const input = reviewSchema.parse(body);
    return this.reviewsService.reviewChangeRequest(changeRequestId, "system-reviewer", input.decision, input.comment);
  }
}

