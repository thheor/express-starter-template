import { Router } from "express";
import login from "./users/login.routes.ts";

const router: Router = Router();

router.use("/login", login);

export default router;
