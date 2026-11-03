import type { Request, Response } from "express";
import { auth } from "../../utils/auth.ts";
import { fromNodeHeaders } from "better-auth/node";

const session = async (req: Request, res: Response) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  return res.status(200).json({
    success: true,
    message: "Success",
    session: session,
  });
};

export default session;
