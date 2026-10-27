import express, { json } from "express";
import cors from "cors";
import { apiReference } from "@scalar/express-api-reference";
import { Logger } from "tslog";
import specs from "./openapi.json" with { type: "json" };

const app = express();
const log = new Logger();

app.use(json());
app.use(cors());

app.use(
  "/docs",
  apiReference({
    spec: {
      content: specs,
    },
  }),
);

app.get("/", (req, res) => {
  res.send("Hello express with tslog");
});

app.listen(3000, () => {
  log.info("Server listening on localhost:3000");
});
