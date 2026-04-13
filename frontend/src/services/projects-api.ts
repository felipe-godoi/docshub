import { apiRequest } from "./api-client";

export interface ProjectSummary {
  id: string;
  slug: string;
  name: string;
  status: "active" | "archived";
  description?: string | null;
}

export interface ProjectMembershipSummary {
  id: string;
  projectId: string;
  userId: string;
  projectRole: "reader" | "collaborator" | "manager";
  user?: {
    id: string;
    email: string;
    name: string;
    globalRole: string;
    status: string;
  };
}

export interface CreateProjectInput {
  slug: string;
  name: string;
  description?: string;
}

export interface UpdateProjectInput {
  slug?: string;
  name?: string;
  description?: string;
}

export interface CreateProjectMembershipInput {
  userId: string;
  projectRole: "reader" | "collaborator" | "manager";
}

export function listProjects(): Promise<ProjectSummary[]> {
  return apiRequest<ProjectSummary[]>("/projects");
}

export function createProject(input: CreateProjectInput): Promise<ProjectSummary> {
  return apiRequest<ProjectSummary>("/projects", {
    method: "POST",
    body: input
  });
}

export function updateProject(projectId: string, input: UpdateProjectInput): Promise<ProjectSummary> {
  return apiRequest<ProjectSummary>(`/projects/${projectId}`, {
    method: "PATCH",
    body: input
  });
}

export function deleteProject(projectId: string): Promise<void> {
  return apiRequest<void>(`/projects/${projectId}`, {
    method: "DELETE"
  });
}

export function listProjectMemberships(projectId: string): Promise<ProjectMembershipSummary[]> {
  return apiRequest<ProjectMembershipSummary[]>(`/projects/${projectId}/memberships`);
}

export function createProjectMembership(
  projectId: string,
  input: CreateProjectMembershipInput
): Promise<ProjectMembershipSummary> {
  return apiRequest<ProjectMembershipSummary>(`/projects/${projectId}/memberships`, {
    method: "POST",
    body: input
  });
}
