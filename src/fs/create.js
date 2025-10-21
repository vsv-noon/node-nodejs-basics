import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const create = async () => {
  const file = "fresh.txt";
  const filePath = path.join(__dirname, "files", file);
  const content = "I am fresh and young";

  try {
    await fs.access(filePath, fs.constants.F_OK);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile(filePath, content);
    } else {
      throw new Error("FS operation failed");
    }
  }
};

await create();
