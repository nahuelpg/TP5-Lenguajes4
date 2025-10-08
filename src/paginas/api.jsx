import { useEffect, useState } from "react";

const MONEDAS = [
  { code: "USD", name: "Dólar estadounidense", flag: "us" },
  { code: "EUR", name: "Euro",                 flag: "eu" },
  { code: "BRL", name: "Real brasileño",       flag: "br" },
  { code: "CLP", name: "Peso chileno",         flag: "cl" },
];

export default function Api() {
  // Estado inicial seguro (null) y control de carga/error
  const [data, setData]   = useState(null); // { date, rates: {...} }
  const [loading, setLoading] = useState(true);
  const [err, setErr]     = useState("");

  useEffect(() => {
  fetch("https://open.er-api.com/v6/latest/USD")
    .then((res) => res.json())
    .then((json) => setData(json))
    .catch((err) => console.error(err))
    .finally(() => setLoading(false));
    }, []);


  if (loading) return <div className="card">Cargando cotizaciones…</div>;
  if (err)     return <div className="card error">Error: {err}</div>;
  if (!data?.rates) return <div className="card">Sin datos de tasas.</div>;

  return (
    <section className="card" style={{ width: "100%", maxWidth: 1100 }}>
      <h2 style={{ textAlign: "center", marginBottom: 6 }}>API – Cotizaciones</h2>
      <p className="meta" style={{ textAlign: "center", marginBottom: 18 }}>
        Base: <strong>ARS</strong> — Fecha: {data.date}
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 16
      }}>
        {MONEDAS.map(({ code, name, flag }) => {
          const arsToMoneda = data.rates?.[code];       // 1 ARS = X code
          const monedaToArs = arsToMoneda ? 1/arsToMoneda : null; // 1 code = Y ARS
          return (
            <article key={code} className="card" style={{ background:"#121520" }}>
              <header style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                <img
                  src={`https://flagcdn.com/80x60/${flag}.png`}
                  alt={`Bandera ${name}`}
                  width={40}
                  height={30}
                  style={{ borderRadius: 6, objectFit:"cover" }}
                />
                <div>
                  <strong style={{ fontSize: 18 }}>{code}</strong>
                  <div className="meta">{name}</div>
                </div>
              </header>
              <ul style={{ listStyle:"none", padding:0, margin:0, lineHeight:1.8 }}>
                <li>1 <strong>ARS</strong> = <strong>{arsToMoneda?.toFixed(6) ?? "—"}</strong> {code}</li>
                <li>1 <strong>{code}</strong> = <strong>{monedaToArs ? monedaToArs.toFixed(2) : "—"}</strong> ARS</li>
                <li className="meta">Fuente: exchangerate.host</li>
              </ul>
            </article>
          );
        })}
      </div>
        
    </section>
  );
}
/**
 * API pública utilizada: https://api.exchangerate.host/latest
 * No requiere API key.
 * Mostramos 4 campos mínimos: moneda, nombre, valor vs ARS, valor inverso, fecha.
 */