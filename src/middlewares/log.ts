import { Logger } from "tslog";
import { Router } from "express";

const log = new Logger({ type: "pretty" });
const router: Router = Router();

router.use((req, res, next) => {
  const start = performance.now();
  res.on("finish", () => {
    log.info(`[${res.statusCode}]: ${req.method} ${req.originalUrl}`, {
      ip: req.ip,
      latencyMs: Math.round(performance.now() - start),
    });
  });
  next();
});

export default router;
