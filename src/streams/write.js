import { createWriteStream } from "fs";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const write = async () => {
  const filePath = path.join(__dirname, "files", "fileToWrite.txt");

  console.log(
    `Type your content and press Ctrl+D to save it to fileToWrite.txt`
  );

  const writableStream = createWriteStream(filePath);

  process.stdin.pipe(writableStream);

  writableStream.on("finish", () => {
    console.log("Content has been written to fileToWrite.txt");
  });

  writableStream.on("error", (err) => {
    console.error("Error writing to file:", err);
  });
};

await write();
