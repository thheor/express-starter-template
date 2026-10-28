import { Logger } from "tslog";

const logger = new Logger({
  type: "pretty",
  clock: () => {
    const now = new Date();

    return new Date(now.getTime() + 7 * 60 * 60 * 1000);
  },
});

export default logger;
