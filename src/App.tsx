import { Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Aves from "./pages/Aves";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/aves" element={<Aves />} />
    </Routes>
  );
}