import { Client } from "pg";
import { expect, inject, test } from "vitest";

const statusUrl = `${inject("baseUrl")}/api/v1/status`;

async function connect() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await client.connect();
  return client;
}

test("GET /api/v1/status retorna a data e a hora da requisição", async () => {
  const before = Date.now();
  const response = await fetch(statusUrl);
  const after = Date.now();
  const { updated_at } = await response.json();

  expect(response.status).toBe(200);
  expect(new Date(updated_at).toISOString()).toBe(updated_at);
  expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(before);
  expect(Date.parse(updated_at)).toBeLessThanOrEqual(after);
});

test("GET /api/v1/status retorna a situação real do banco", async () => {
  const clients = [await connect(), await connect(), await connect()];

  try {
    const response = await fetch(statusUrl);
    const { database } = (await response.json()).dependencies;
    const { rows } = await clients[0].query("SHOW max_connections");

    expect(response.status).toBe(200);
    expect(database).toEqual({
      version: "19.0",
      max_connections: Number(rows[0].max_connections),
      opened_connections: expect.any(Number),
    });
    // As três conexões deste teste mais a da própria rota.
    expect(database.opened_connections).toBeGreaterThanOrEqual(4);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  } finally {
    await Promise.all(clients.map((client) => client.end()));
  }
});
