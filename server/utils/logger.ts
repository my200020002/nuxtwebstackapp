import path from "node:path";
import fs from "node:fs";
import ws from "winston";
const logDir = path.resolve("logs");
fs.mkdirSync(logDir, { recursive: true });
const logger = ws.createLogger({
  transports: [
    new ws.transports.Console({
      format: ws.format.combine(ws.format.colorize(), ws.format.simple()),
    }),
    new ws.transports.File({
      filename: "app.log",
      level: "info",
      dirname: "logs",
      maxsize: 50 * 1024 * 1024, // 5MB
      maxFiles: 300,
      tailable: true
    }),
  ],
});
export { logger };
