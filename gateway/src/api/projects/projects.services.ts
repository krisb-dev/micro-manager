class ProjectsService {
  public getAll = async () => {
    return {
      data: ["hello", "projectsService"],
      total: 2,
    };
  };
}

export const projectsService = new ProjectsService();
