import { Injectable } from "@nestjs/common";
import { ReviewsRepository } from "./reviews.repository";

@Injectable()
export class ReviewsService {
  constructor(private readonly reviewsRepository: ReviewsRepository) {}

  reviewChangeRequest(changeRequestId: string, reviewerId: string, decision: "approve" | "reject" | "request_changes", comment?: string) {
    return this.reviewsRepository.createReview(changeRequestId, reviewerId, decision, comment);
  }
}

