import { createReadStream, createWriteStream } from "fs";
import path from "path";
import { fileURLToPath } from "node:url";
import zlib from "zlib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compress = async () => {
  const sourceFile = path.join(__dirname, "files", "fileToCompress.txt");
  const destinationFile = path.join(__dirname, "files", "archive.gz");
  const readableStream = createReadStream(sourceFile);
  const writableStream = createWriteStream(destinationFile);
  const gzip = zlib.createGzip();

  readableStream.pipe(gzip).pipe(writableStream);
};

await compress();
