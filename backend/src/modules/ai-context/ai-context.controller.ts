import { Controller, Get, Param } from "@nestjs/common";
import { AiContextService } from "./ai-context.service";

@Controller("projects")
export class AiContextController {
  constructor(private readonly aiContextService: AiContextService) {}

  @Get(":projectId/ai-context/export")
  exportAiContext(@Param("projectId") projectId: string) {
    return this.aiContextService.exportProjectContext(projectId);
  }
}

