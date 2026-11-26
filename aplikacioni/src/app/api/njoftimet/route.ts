import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import { getSql } from "../../../lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId || !/^\d+$/.test(userId)) return Response.json({ error: "Hyr ne llogari." }, { status: 401 });
  try {
    const sql = getSql();
    const rows = await sql`SELECT n.id::text AS id, n.kerkesa_id::text AS "kerkesaId", n.udhetim_id AS "udhetimId", n.lloji,
      n.krijuar_me AS "krijuarMe", n.lexuar_me AS "lexuarMe", u.nisja, u.destinacioni, u.ora, p.emri AS shoferi
      FROM njoftimet n JOIN udhetimet u ON u.id = n.udhetim_id JOIN kerkesat_vendet k ON k.id = n.kerkesa_id
      JOIN profilet p ON p.github_id = u.shofer_id WHERE n.marresi_id = ${userId} ORDER BY n.krijuar_me DESC LIMIT 100`;
    return Response.json({ njoftimet: rows }, { headers: { "Cache-Control": "private, no-store" } });
  } catch { return Response.json({ error: "Njoftimet nuk u lexuan." }, { status: 503 }); }
}
