import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copy = async () => {
  const sourceDir = path.join(__dirname, "files");
  const destinationDir = path.join(__dirname, "files_copy");

  try {
    await fs.access(sourceDir, fs.constants.F_OK);
  } catch (error) {
    throw new Error("FS operation failed");
  }

  try {
    await fs.access(destinationDir, fs.constants.F_OK);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.cp(sourceDir, destinationDir, { recursive: true });
    } else {
      throw new Error("FS operation failed");
    }
  }
};

await copy();
