import { Injectable } from "@nestjs/common";

@Injectable()
export class PublicationService {
  publishApprovedVersion() {
    return { status: "published" as const };
  }
}

