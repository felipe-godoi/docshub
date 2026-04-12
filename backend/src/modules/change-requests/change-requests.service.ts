import { Injectable, NotFoundException } from "@nestjs/common";
import { ChangeRequestsRepository } from "./change-requests.repository";

export interface SubmitChangeRequestInput {
  title: string;
  summary?: string;
  bodyMarkdown: string;
}

@Injectable()
export class ChangeRequestsService {
  constructor(private readonly changeRequestsRepository: ChangeRequestsRepository) {}

  async getChangeRequest(changeRequestId: string) {
    const changeRequest = await this.changeRequestsRepository.getById(changeRequestId);

    if (!changeRequest) {
      throw new NotFoundException("Change request not found");
    }

    return changeRequest;
  }

  createChangeRequest(documentId: string, data: SubmitChangeRequestInput) {
    return this.changeRequestsRepository.createAndSubmit(documentId, data);
  }
}
