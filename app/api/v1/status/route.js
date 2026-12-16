import { query } from "../../../../infra/database.js";

// O status deve ser consultado a cada requisição, nunca no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const result = await query(`
    SELECT
      '18.0' AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: result.rows[0],
    },
  });
}
