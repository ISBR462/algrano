import Link from "next/link";
import Board from "@/components/Board";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const { data } = await supabase.from("boards").select("*").eq("id", id).maybeSingle();
    if (data) {
      const n = Array.isArray(data.items) ? data.items.length : 0;
      return {
        title: `${n} cosas importan · AlGrano`,
        description: data.resumen || "Tablero de pendientes de un grupo de WhatsApp.",
      };
    }
  } catch {}
  return { title: "Tablero · AlGrano", description: "Tablero de pendientes de un grupo de WhatsApp." };
}

export default async function SharedBoard({ params }) {
  const { id } = await params;
  const { data } = await supabase.from("boards").select("*").eq("id", id).maybeSingle();

  return (
    <main className="wrap">
      <aside className="col-izq">
      <header className="hero">
        <p className="label">{data?.nombre ? `Tablero compartido · ${data.nombre}` : "Tablero compartido"}</p>
        <h1><span className="t-serif">Al</span><span className="t-sans">grano</span></h1>
      </header>
      <Link className="btn share" href="/">Crear el mío →</Link>
      </aside>
      <div className="col-der">
      {data ? <Board resumen={data.resumen} items={data.items} /> : <p className="error">No encontré este tablero.</p>}
      </div>
    </main>
  );
}
