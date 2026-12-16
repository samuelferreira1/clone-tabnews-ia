import { Client } from "pg";

export async function query(text, values) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5_000,
  });

  try {
    await client.connect();
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
