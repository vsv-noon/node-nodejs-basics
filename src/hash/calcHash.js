import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const calculateHash = async () => {
  const filePath = path.join(__dirname, "files", "fileToCalculateHashFor.txt");
  const fileStream = fs.createReadStream(filePath);
  const hash = crypto.createHash("sha256");

  fileStream.on("data", (chunk) => {
    hash.update(chunk);
  });

  fileStream.on("end", () => {
    const hexHash = hash.digest("hex");
    console.log("SHA256 hash:", hexHash);
  });

  fileStream.on("error", (error) => {
    console.error("Error calculating hash:", error);
  });
};

await calculateHash();
