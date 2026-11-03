import type { Request, Response, NextFunction } from "express";
import logger from "../utils/logger.ts";

const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  logger.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
};

export default errorHandler;
