import { getServerSession } from "next-auth";
import { authOptions } from "../../../../lib/auth";
import { getSql } from "../../../../lib/db";

export async function PATCH(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId || !/^\d+$/.test(userId)) return Response.json({ error: "Hyr ne llogari." }, { status: 401 });
  if (!/^\d+$/.test(id)) return Response.json({ error: "Njoftimi nuk eshte i vlefshem." }, { status: 400 });
  try {
    const sql = getSql();
    const rows = await sql`UPDATE njoftimet SET lexuar_me = COALESCE(lexuar_me, now())
      WHERE id = ${id} AND marresi_id = ${userId} RETURNING id::text AS id, lexuar_me AS "lexuarMe"`;
    if (!rows.length) return Response.json({ error: "Njoftimi nuk u gjet." }, { status: 404 });
    return Response.json({ njoftim: rows[0] }, { headers: { "Cache-Control": "private, no-store" } });
  } catch { return Response.json({ error: "Leximi nuk u ruajt." }, { status: 503 }); }
}
