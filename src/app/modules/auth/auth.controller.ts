import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import sendResponse from "../../shared/sendResponse";

const registerPatient = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const data = await AuthService.registerPatient(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Patient registered successfully",
    data,
  });
});

const loginPatient = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;

  const data = await AuthService.loginPatient(payload);
  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Patient login successfully",
    data,
  });
});

export const AuthController = {
  registerPatient,
  loginPatient,
};
