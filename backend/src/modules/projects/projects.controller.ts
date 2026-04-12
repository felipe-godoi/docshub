import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { z } from "zod";
import { ProjectsService } from "./projects.service";

const createProjectSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional()
});

const createMembershipSchema = z.object({
  userId: z.string().uuid(),
  projectRole: z.enum(["reader", "collaborator", "manager"])
});

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  listProjects() {
    return this.projectsService.listProjects();
  }

  @Post()
  createProject(@Body() body: unknown) {
    return this.projectsService.createProject(createProjectSchema.parse(body));
  }

  @Get(":projectId/memberships")
  listProjectMemberships(@Param("projectId") projectId: string) {
    return this.projectsService.listProjectMemberships(projectId);
  }

  @Post(":projectId/memberships")
  createProjectMembership(@Param("projectId") projectId: string, @Body() body: unknown) {
    return this.projectsService.createProjectMembership(projectId, createMembershipSchema.parse(body));
  }
}
