import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const STARTUP_TIMEOUT_MS = 30_000;

async function getFreePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

// Sobe o build de produção (`next start`) e informa a URL aos testes.
export default async function setup(project) {
  // O `next start` não lê `.env.development`. Variáveis já definidas prevalecem.
  process.loadEnvFile(new URL("../.env.development", import.meta.url));

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

  const server = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "ignore", "inherit"],
    },
  );
  const exited = once(server, "exit");

  const stop = async () => {
    server.kill();
    await exited;
  };

  const deadline = Date.now() + STARTUP_TIMEOUT_MS;
  while (true) {
    if (server.exitCode !== null) {
      throw new Error("O servidor encerrou antes de responder.");
    }
    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(5_000) });
      break;
    } catch {
      if (Date.now() > deadline) {
        await stop();
        throw new Error("O servidor não respondeu a tempo.");
      }
      await sleep(200);
    }
  }

  project.provide("baseUrl", baseUrl);
  return stop;
}
