import { Module } from "@nestjs/common";
import { ChangeRequestsController, DocumentChangeRequestsController } from "./change-requests.controller";
import { ChangeRequestsService } from "./change-requests.service";
import { ChangeRequestsRepository } from "./change-requests.repository";

@Module({
  controllers: [ChangeRequestsController, DocumentChangeRequestsController],
  providers: [ChangeRequestsService, ChangeRequestsRepository],
  exports: [ChangeRequestsService]
})
export class ChangeRequestsModule {}
