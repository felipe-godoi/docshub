import { Module } from "@nestjs/common";
import { AiContextController } from "./ai-context.controller";
import { AiContextService } from "./ai-context.service";
import { AiContextRepository } from "./ai-context.repository";
import { AiContextExportMapper } from "./ai-context-export.mapper";

@Module({
  controllers: [AiContextController],
  providers: [AiContextService, AiContextRepository, AiContextExportMapper],
  exports: [AiContextService]
})
export class AiContextModule {}

