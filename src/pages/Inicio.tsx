import { useNavigate } from "react-router-dom";

export default function Inicio() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "grid", placeItems: "center", height: "100vh" }}>
      <h1>Inicio</h1>
      <h1>Paulina Alejandra Andrade García - 20006075</h1>
      <button
        onClick={() => navigate("/aves")}
        style={{ padding: "10px 20px", borderRadius: 8, background: "#0ea5e9", color: "white" }}
      >
        Cargar
      </button>
    </div>
  );
}