import { Response } from "express";

interface IResponseData<T> {
  httpStatusCode: number;
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

const sendResponse = <T>(res: Response, responseData: IResponseData<T>) => {
  const { httpStatusCode, success, message, data, error } = responseData;
  res.status(httpStatusCode).json({
    success,
    message,
    data,
    error,
  });
};

export default sendResponse;
