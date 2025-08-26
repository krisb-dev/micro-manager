import { Router } from "express";
import { projectsController } from "./projects.controller";

class ProjectsRouter {
  private readonly router;
  private readonly controller;

  constructor(projectsController: any) {
    this.router = Router();
    this.controller = projectsController;
    this.initialiseRoutes();
  }

  initialiseRoutes() {
    this.router.get("/", this.controller.getAll);
  }

  getRouter() {
    return this.router;
  }
}

export const projectsRouter = new ProjectsRouter(projectsController);
