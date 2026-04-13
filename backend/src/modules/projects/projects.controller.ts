import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { z } from "zod";
import { ProjectsService } from "./projects.service";

const createProjectSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional()
});

const updateProjectSchema = z
  .object({
    slug: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    description: z.string().optional()
  })
  .refine((input) => Object.keys(input).length > 0, {
    message: "At least one field must be provided"
  });

const createMembershipSchema = z.object({
  userId: z.string().uuid(),
  projectRole: z.enum(["reader", "collaborator", "manager"])
});

const projectIdSchema = z.string().uuid();

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  listProjects() {
    return this.projectsService.listProjects();
  }

  @Post()
  createProject(@Body() body: unknown) {
    return this.projectsService.createProject(parseInput(createProjectSchema, body));
  }

  @Patch(":projectId")
  updateProject(@Param("projectId") projectId: string, @Body() body: unknown) {
    return this.projectsService.updateProject(parseProjectId(projectId), parseInput(updateProjectSchema, body));
  }

  @Delete(":projectId")
  async archiveProject(@Param("projectId") projectId: string) {
    await this.projectsService.archiveProject(parseProjectId(projectId));
  }

  @Get(":projectId/memberships")
  listProjectMemberships(@Param("projectId") projectId: string) {
    return this.projectsService.listProjectMemberships(parseProjectId(projectId));
  }

  @Post(":projectId/memberships")
  createProjectMembership(@Param("projectId") projectId: string, @Body() body: unknown) {
    return this.projectsService.createProjectMembership(
      parseProjectId(projectId),
      parseInput(createMembershipSchema, body)
    );
  }
}

function parseInput<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body);

  if (!result.success) {
    throw new BadRequestException(result.error.issues.map((issue) => issue.message).join(", "));
  }

  return result.data;
}

function parseProjectId(projectId: string): string {
  const result = projectIdSchema.safeParse(projectId);

  if (!result.success) {
    throw new BadRequestException("Invalid project id");
  }

  return result.data;
}
