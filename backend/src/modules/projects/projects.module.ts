import { Module } from "@nestjs/common";
import { ProjectsController } from "./projects.controller";
import { ProjectsService } from "./projects.service";
import { ProjectsRepository } from "./projects.repository";
import { ProjectMembershipsRepository } from "./project-memberships.repository";

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService, ProjectsRepository, ProjectMembershipsRepository],
  exports: [ProjectsService]
})
export class ProjectsModule {}

