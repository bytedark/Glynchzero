import { execSync } from "child_process";

try {
  console.log("Running frontend build...");
  execSync("vite build", { stdio: "inherit" });
  console.log("Build complete.");
} catch (error) {
  console.error("Build failed:", error);
  process.exit(1);
}