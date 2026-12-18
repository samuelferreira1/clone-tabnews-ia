import { Client } from "pg";

// Quando existe, a DATABASE_URL (ex.: banco do Neon na Vercel) tem prioridade
// sobre as credenciais separadas, usadas pelo banco local do Docker.
function getClientConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      // Bancos remotos exigem conexão criptografada, com certificado verificado.
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

export async function query(text, values) {
  const client = new Client({
    ...getClientConfig(),
    connectionTimeoutMillis: 5_000,
  });

  try {
    await client.connect();
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
