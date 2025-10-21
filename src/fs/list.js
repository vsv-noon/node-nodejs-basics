import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const list = async () => {
  const filesDir = path.join(__dirname, "files");

  try {
    await fs.access(filesDir, fs.constants.F_OK);

    const files = await fs.readdir(filesDir);

    console.log(files);
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await list();
