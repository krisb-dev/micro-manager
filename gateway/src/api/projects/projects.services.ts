import { projectsClient } from "@micromanager/http-client";

class ProjectsService {
  public getAll = async () => {
    const { data } = await projectsClient().get("/projects");

    console.log(data);
    return {
      data: ["hello", "projectsService"],
      total: 2,
    };
  };
}

export const projectsService = new ProjectsService();
