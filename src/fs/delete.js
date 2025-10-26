import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const remove = async () => {
  const fileToRemove = path.join(__dirname, "files", "fileToRemove.txt");

  try {
    await fs.access(fileToRemove, fs.constants.F_OK);

    await fs.rm(fileToRemove);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await remove();
