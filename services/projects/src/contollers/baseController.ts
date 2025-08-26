import { Request, Response, NextFunction } from "express";

export interface ApiErrorResponse {
  code: number;
  message: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: ApiErrorResponse;
}

export abstract class BaseController {
  /**
   * Handles sending a success response
   * @param res
   * @param data
   * @param message
   * @param statusCode
   * @returns
   */
  protected sendSuccess<T>(
    res: Response,
    data: T,
    message: string = "Success",
    statusCode: number = 200
  ): Response {
    const response: ApiResponse<T> = {
      success: true,
      data,
      message,
    };

    return res.status(statusCode).json(response);
  }

  protected sendError(
    res: Response,
    error: ApiErrorResponse,
    statusCode: number = 400
  ): Response {
    {
      const response: ApiResponse = {
        success: false,
        error,
      };

      return res.status(statusCode).json(response);
    }
  }

  protected sendServerError(
    res: Response,
    error: ApiErrorResponse = { code: 500, message: "Internal server error" }
  ): Response {
    return this.sendError(res, error, 500);
  }

  protected sendNotFound(
    res: Response,
    message: string = "Resource not found"
  ): Response {
    const error: ApiErrorResponse = { code: 404, message: message };

    return this.sendError(res, error, 404);
  }

  protected asyncHandler(
    fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
  ) {
    return (req: Request, res: Response, next: NextFunction) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }
}
