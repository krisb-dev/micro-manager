import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import { ErrorHandler } from "./utils/errorHandler/errorHandler.middleware";
import dotenv from "dotenv";

// Routes
import { projectsRouter } from "./api/projects/projects.routes";

class App {
  private readonly app: Application;
  private readonly port: number;

  constructor() {
    dotenv.config();

    this.app = express();
    this.port = parseInt(process.env.PORT || "4000");
    this.init();
  }

  private init = () => {
    this.initMiddleware();
    this.initRoutes();
    this.initErrorHandling();
  };

  private initMiddleware = () => {
    this.app.use(cors());
    this.app.use(helmet());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  };

  private initRoutes = () => {
    this.app.get("/health", (req, res) => {
      res
        .status(200)
        .json({ status: "OK", timestamp: new Date().toISOString() });
    });

    this.app.use("/api/v1/projects", projectsRouter.getRouter());
  };

  private initErrorHandling = () => {
    // Fixed typo
    this.app.use(ErrorHandler.notFound);
    this.app.use(ErrorHandler.serverError);
  };

  // ADD THIS METHOD FOR TESTING ACCESS
  public getApp(): Application {
    return this.app;
  }

  public listen() {
    this.app.listen(this.port, () => {
      console.log(
        `🎨 Projects Service is running on http://localhost:${this.port}`
      );
    });
  }
}

export { App };
