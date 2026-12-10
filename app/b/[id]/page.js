import Link from "next/link";
import Board from "@/components/Board";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function SharedBoard({ params }) {
  const { id } = await params;
  const { data } = await supabase.from("boards").select("*").eq("id", id).maybeSingle();

  return (
    <main className="wrap">
      <header className="hero">
        <p className="label">{data?.nombre ? `Tablero compartido · ${data.nombre}` : "Tablero compartido"}</p>
        <h1><span className="t-serif">Al</span><span className="t-sans">grano</span></h1>
      </header>
      {data ? <Board resumen={data.resumen} items={data.items} /> : <p className="error">No encontré este tablero.</p>}
      <Link className="btn share" href="/">Crear el mío →</Link>
    </main>
  );
}
