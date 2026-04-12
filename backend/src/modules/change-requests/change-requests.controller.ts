import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { z } from "zod";
import { ChangeRequestsService } from "./change-requests.service";

const submitChangeRequestSchema = z.object({
  title: z.string().min(1),
  summary: z.string().optional(),
  bodyMarkdown: z.string().min(1)
});

@Controller("change-requests")
export class ChangeRequestsController {
  constructor(private readonly changeRequestsService: ChangeRequestsService) {}

  @Get(":changeRequestId")
  getChangeRequest(@Param("changeRequestId") changeRequestId: string) {
    return this.changeRequestsService.getChangeRequest(changeRequestId);
  }
}

@Controller("documents")
export class DocumentChangeRequestsController {
  constructor(private readonly changeRequestsService: ChangeRequestsService) {}

  @Post(":documentId/change-requests")
  createChangeRequest(@Param("documentId") documentId: string, @Body() body: unknown) {
    return this.changeRequestsService.createChangeRequest(documentId, submitChangeRequestSchema.parse(body));
  }
}
