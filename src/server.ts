import express, { json } from "express";
import cors from "cors";
import { apiReference } from "@scalar/express-api-reference";
import logger from "./utils/logger.ts";
import specs from "./openapi.json" with { type: "json" };
import globalMiddleware from "./middlewares/log.ts";
import usersRouter from "./routes/users/user.routes.ts";

const app = express();

app.use(json());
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

app.listen(3000, () => {
  logger.info("Server listening on localhost:3000");
});
