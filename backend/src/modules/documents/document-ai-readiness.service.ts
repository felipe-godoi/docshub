import { Injectable } from "@nestjs/common";

@Injectable()
export class DocumentAiReadinessService {
  canBeMarkedAiReady(isPublished: boolean): boolean {
    return isPublished;
  }
}

