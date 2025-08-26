import { prisma, Project } from "@micromanager/database";

interface GetAllResponse {
  data: string[];
  total: number;
}

class ProjectsService {
  public getAll = async () => {
    const projects = await prisma.project.findMany();

    return {
      projects,
      total: 2,
    };
  };
}

export const projectsService = new ProjectsService();
