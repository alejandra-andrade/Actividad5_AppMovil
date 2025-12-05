import { useEffect, useState } from "react";
import axios from "axios";

interface Recording {
  id: string;
  gen?: string;     // género científico
  en?: string;      // nombre común
  loc?: string;     // ubicación
  rec?: string;     // descubridor (recordist)
  file?: string;    // enlace al audio
}

export default function Aves() {
  const [aves, setAves] = useState<Recording[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data } = await axios.get("https://xeno-canto.org/api/3/recordings", {
          params: {
            query: "cnt:Guatemala",
            key: import.meta.env.VITE_XENO_KEY, // tu API key desde .env
          },
        });

        // Mapeamos los campos que nos interesan
        const mapped = data.recordings.map((r: any) => ({
          id: r.id,
          gen: r.gen,
          en: r.en,
          loc: r.loc,
          rec: r.rec ?? r.recordist,
          file: r.file,
        }));

        setAves(mapped);
      } catch (e) {
        console.error("Error al cargar:", e);
        setError("No se pudieron cargar las aves de Guatemala.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Cargando aves...</p>;
  if (error) return <p style={{ padding: 20, color: "tomato" }}>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Aves de Guatemala</h1>
      <div style={{ display: "grid", gap: 16 }}>
        {aves.map((ave) => (
          <div
            key={ave.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 12,
              background: "#fafafa",
            }}
          >
            <strong style={{ fontSize: 16 }}>{ave.en ?? "Nombre desconocido"}</strong>
            <p>Género: {ave.gen ?? "No disponible"}</p>
            <p>Ubicación: {ave.loc ?? "No disponible"}</p>
            <p>Descubridor: {ave.rec ?? "No disponible"}</p>

            {ave.file ? (
              <audio controls preload="none" style={{ width: "100%", marginTop: 8 }}>
                <source src={ave.file} type="audio/mpeg" />
                Tu navegador no soporta audio.
              </audio>
            ) : (
              <p style={{ fontSize: 12, color: "#999" }}>Sin grabación disponible</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}