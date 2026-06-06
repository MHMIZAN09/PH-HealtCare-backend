/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, RequestHandler, Response } from "express";

const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (error: any) {
      console.log("Error retrieving specialties:", error);
      res.status(500).json({
        success: false,
        message: "Failed to retrieve specialties",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  };
};

export default catchAsync;
