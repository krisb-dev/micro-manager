import { Request, Response, NextFunction } from "express";
import { BaseController } from "../../contollers/baseController";
import { projectsService } from "./projects.services";

class ProjectsController extends BaseController {
  public getAll = this.asyncHandler(
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<Response> => {
      try {
        const { projects, total } = await projectsService.getAll();

        return this.sendSuccess(
          res,
          { data: projects, total: total },
          "Success"
        );
      } catch (error) {
        {
          const error: any = {
            code: 500,
            message: "error",
          };

          return this.sendServerError(res, error);
        }
      }
    }
  );
}

export const projectsController = new ProjectsController();
