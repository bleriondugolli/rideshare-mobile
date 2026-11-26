import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../lib/auth";
import { getSql } from "../../../../lib/db";

export const dynamic = "force-dynamic";

export default async function Kerkesa({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ kerkesa?: string; njoftim?: string }>;
}) {
  const { id: tripId } = await params;
  const { kerkesa, njoftim } = await searchParams;
  const userId = (await getServerSession(authOptions))?.user?.id;
  let row: Record<string, unknown> | undefined;
  if (userId && /^\d+$/.test(userId) && kerkesa && /^\d+$/.test(kerkesa) && njoftim && /^\d+$/.test(njoftim)) {
    const sql = getSql();
    const rows = await sql`UPDATE njoftimet n SET lexuar_me = COALESCE(n.lexuar_me, now())
      FROM kerkesat_vendet k, udhetimet u
      WHERE n.id = ${njoftim} AND n.kerkesa_id = ${kerkesa} AND n.udhetim_id = ${tripId}
        AND n.marresi_id = ${userId} AND k.id = n.kerkesa_id AND k.udhetar_id = ${userId}
        AND u.id = n.udhetim_id
      RETURNING k.id::text AS id, k.status, u.id AS "udhetimId", u.nisja, u.destinacioni, u.ora, u.vende`;
    row = rows[0] as Record<string, unknown> | undefined;
  }
  if (!row) return <main><h1>Kërkesa nuk u gjet</h1><p>Nuk ke leje për këtë kërkesë ose njoftim.</p><Link href={`/udhetimi/${encodeURIComponent(tripId)}`}>Kthehu te udhëtimi</Link></main>;
  return <main>
    <Link href={`/udhetimi/${encodeURIComponent(tripId)}`}>← Kthehu te njoftimet</Link>
    <p>DETAJET · K-{String(row.id)}</p><h1>KËRKESA K-{String(row.id)} · UDHËTIMI {String(row.udhetimId)}</h1>
    <p>{String(row.nisja)} → {String(row.destinacioni)} · {String(row.ora)}</p>
    <p>Statusi: {row.status === "e pranuar" ? "U pranua" : "Në pritje"}</p><p>Vende të lira: {String(row.vende)}</p>
    <p role="status">Njoftimi u shënua si i lexuar.</p>
  </main>;
}
