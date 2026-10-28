import type { Request, Response } from "express";

const login = async (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Login route",
  });
};

export default login;
