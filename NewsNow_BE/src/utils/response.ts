import { Response } from "express";

export const sendSuccess = (
  res: Response,
  statusCode: number,
  data?: unknown,
  message = "Success",
  code = "SUCCESS",
) => {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    code,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  statusCode: number,
  message = "Request failed",
  code = "ERROR",
  data?: unknown,
) => {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    code,
    message,
    data,
  });
};
