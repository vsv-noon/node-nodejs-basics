import { createReadStream, createWriteStream } from "fs";
import path from "path";
import { fileURLToPath } from "node:url";
import zlib from "zlib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const decompress = async () => {
  const sourceFile = path.join(__dirname, "files", "archive.gz");
  const destinationFile = path.join(__dirname, "files", "fileToCompress.txt ");
  const readableStream = createReadStream(sourceFile);
  const writableStream = createWriteStream(destinationFile);
  const gunzip = zlib.createGunzip();

  readableStream.pipe(gunzip).pipe(writableStream);
};

await decompress();
