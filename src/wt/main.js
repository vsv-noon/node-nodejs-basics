import { Worker } from "worker_threads";
import os from "os";
import path from "path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const performCalculations = async () => {
  const workerPath = path.join(__dirname, "worker.js");
  const cores = os.cpus().length;
  const promises = [];

  for (let i = 0; i < cores; i++) {
    const n = 10 + i;
    const worker = new Worker(workerPath, { workerData: n });

    const p = new Promise((resolve) => {
      worker.on("message", (msg) => {
        resolve({
          status: "resolved",
          data: msg,
        });
      });

      worker.on("error", (err) => {
        resolve({
          status: "error",
          data: null,
        });
      });

      worker.on("exit", (code) => {
        if (code !== 0) {
          resolve({ status: "error", data: null });
        }
      });
    });

    promises.push(p);
  }

  const results = await Promise.all(promises);

  console.log(results);
  return results;
};

await performCalculations();
