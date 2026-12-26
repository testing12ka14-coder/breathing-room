import { runAgent } from "./pipeline.js";
const dryRun = process.argv.includes("--dry-run");
runAgent(dryRun).catch((error: unknown) => {
  console.error("Agent stopped safely:", error instanceof Error ? error.message : "Unknown failure");
  process.exitCode = 1;
});
