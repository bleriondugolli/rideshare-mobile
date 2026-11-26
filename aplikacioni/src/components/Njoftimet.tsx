"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Njoftim = { id: string; kerkesaId: string; udhetimId: string; lloji: string; lexuarMe: string | null; nisja: string; destinacioni: string; ora: string; shoferi: string };

export function Njoftimet({ udhetimId }: { udhetimId: string }) {
  const [items, setItems] = useState<Njoftim[]>([]);
  const [error, setError] = useState("");
  const known = useRef<Set<string> | null>(null);
  const toasted = useRef(new Set<string>());
  const [toast, setToast] = useState("");

  useEffect(() => {
    let active = true;
    let busy = false;
    const read = async () => {
      if (busy || !navigator.onLine) return;
      busy = true;
      try {
        const response = await fetch("/api/njoftimet", { cache: "no-store" });
        if (!response.ok) throw new Error("Njoftimet nuk u lexuan.");
        const data = await response.json() as { njoftimet: Njoftim[] };
        if (!active) return;
        if (known.current) {
          const fresh = data.njoftimet.find((item) => !known.current!.has(item.id) && !toasted.current.has(item.id));
          if (fresh) {
            toasted.current.add(fresh.id);
            setToast(`Përgjigje e re për kërkesën ${fresh.kerkesaId}`);
            window.setTimeout(() => setToast(""), 5000);
          }
        }
        known.current = new Set(data.njoftimet.map((item) => item.id));
        setItems(data.njoftimet);
        setError("");
      } catch { if (active) setError("Pa lidhje · shfaqet pamja e fundit"); }
      finally { busy = false; }
    };
    void read();
    const timer = window.setInterval(() => void read(), 5000);
    const online = () => void read();
    window.addEventListener("online", online);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener("online", online); };
  }, []);

  const unread = items.filter((item) => !item.lexuarMe).length;
  return <section aria-live="polite">
    <h2>Njoftimet <span aria-label={`${unread} te palexuara`}>{unread}</span></h2>
    {toast && <p role="status">{toast}</p>}{error && <p role="status">{error}</p>}
    {items.length ? <ul className="request-list">{items.map((n) => <li key={n.id}>
      <strong>N-{n.id} · {n.lexuarMe ? "Lexuar" : "I palexuar"}</strong>
      <p>{n.shoferi} e pranoi kërkesën</p><p>Kërkesa K-{n.kerkesaId} · udhëtimi {n.udhetimId}</p>
      <Link href={`/udhetimi/${encodeURIComponent(n.udhetimId)}/kerkesa?kerkesa=${encodeURIComponent(n.kerkesaId)}&njoftim=${encodeURIComponent(n.id)}`}>Hap kërkesën K-{n.kerkesaId}</Link>
    </li>)}</ul> : <p>Ende pa njoftime</p>}
    {items.length > 0 && items.every((n) => n.udhetimId !== udhetimId) && <p>Njoftimet e udhëtimeve të tjera shfaqen këtu.</p>}
  </section>;
}
