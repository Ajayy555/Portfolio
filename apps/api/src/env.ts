import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { parseApiEnv } from "@portfolio/config";

const apiDir = fileURLToPath(new URL(".", import.meta.url));

config({ path: resolve(apiDir, "../../../.env") });
config();

export const env = parseApiEnv(process.env);
