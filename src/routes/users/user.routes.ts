import { Router } from "express";
import { db } from "../../database/db.ts";
import { usersTable } from "../../database/schema.ts";
import logger from "../../utils/logger.ts";

const router: Router = Router();

router.get("/", async (req, res) => {
  const result = await db.select().from(usersTable);

  logger.info(result);

  return res.json({
    success: true,
    data: result,
  });
});

router.post("/", async (req, res) => {
  const body = req.body;

  const result = await db.insert(usersTable).values(body).returning();

  logger.info(result);

  return res.json({
    success: true,
    data: result,
  });
});

export default router;
