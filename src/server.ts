import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import { apiReference } from "@scalar/express-api-reference";
import logger from "./utils/logger.ts";
import specs from "./openapi.json" with { type: "json" };
import globalMiddleware from "./middlewares/log.ts";
import usersRouter from "./routes/users/user.routes.ts";
import env from "./config/config.ts";

const app = express();

app.use(express.json());
app.use(cors());
app.use(globalMiddleware);

app.use(
  "/docs",
  apiReference({
    spec: {
      content: specs,
    },
  }),
);

app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.send("Hello express with tslog");
});

app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  logger.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(env.PORT, () => {
  logger.info(`Server listening on localhost:${env.PORT}`);
});
