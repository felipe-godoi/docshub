import { Injectable } from "@nestjs/common";
import { AiContextExportMapper } from "./ai-context-export.mapper";
import { AiContextRepository } from "./ai-context.repository";

@Injectable()
export class AiContextService {
  constructor(
    private readonly aiContextRepository: AiContextRepository,
    private readonly aiContextExportMapper: AiContextExportMapper
  ) {}

  async exportProjectContext(projectId: string) {
    const projectDocuments = await this.aiContextRepository.getProjectAiExport(projectId);
    const exportPayload = this.aiContextExportMapper.map(projectDocuments);

    return {
      ...exportPayload,
      projectId
    };
  }
}
