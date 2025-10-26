import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rename = async () => {
  const wrongFilename = path.join(__dirname, "files", "wrongFilename.txt");
  const properFilename = path.join(__dirname, "files", "properFilename.md");

  try {
    await fs.access(wrongFilename, fs.constants.F_OK);
  } catch (error) {
    throw new Error("FS operation failed");
  }

  try {
    await fs.access(properFilename, fs.constants.F_OK);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.rename(wrongFilename, properFilename);
    } else {
      throw new Error("FS operation failed");
    }
  }
};

await rename();
