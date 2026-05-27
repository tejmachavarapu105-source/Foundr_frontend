import { apiClient } from "@/services/api/client";
import { Project, ProjectApplicationPayload, ProjectMember, ProjectPayload } from "@/modules/project/types";

export const projectApi = {
  getProjects: async () => {
    const response = await apiClient.get<Project[]>("/projects");
    return response.data;
  },
  getStartups: async (page = 1, limit = 20) => {
    const response = await apiClient.get<Project[]>("/startups", {
      params: { page, limit }
    });
    return response.data;
  },
  getProjectById: async (id: string) => {
    const response = await apiClient.get<Project>(`/projects/${id}`);
    return response.data;
  },
  createProject: async (payload: ProjectPayload) => {
    const response = await apiClient.post<Project>("/projects", payload);
    return response.data;
  },
  updateProject: async (id: string, payload: ProjectPayload) => {
    const response = await apiClient.patch<Project>(`/projects/${id}`, payload);
    return response.data;
  },
  getMembers: async (id: string) => {
    const response = await apiClient.get<ProjectMember[]>(`/projects/${id}/members`);
    return response.data;
  },
  applyToProject: async (id: string, payload: ProjectApplicationPayload) => {
    const response = await apiClient.post<string>(`/projects/${id}/applications`, payload);
    return response.data;
  }
};
