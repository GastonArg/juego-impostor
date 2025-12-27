/*export default function Ronda({ onFinalizar }) {
  return (
    <div className="screen">
      <h1 className="title">Ronda en curso</h1>

      <button className="button danger" onClick={onFinalizar}>
        Finalizar ronda
      </button>
    </div>
  );
}*/

import { useEffect, useState } from "react";

function Ronda({ jugadores, onFinalizar }) {
  const [jugadorInicio, setJugadorInicio] = useState(null);

  // Elegir jugador al azar cuando arranca la ronda
  useEffect(() => {
    if (jugadores && jugadores.length > 0) {
      const random =
        jugadores[Math.floor(Math.random() * jugadores.length)];
      setJugadorInicio(random);
    }
  }, [jugadores]);

  if (!jugadorInicio) return null;

  return (
    <div className="page page-center fade-in">
      <div className="card" style={{ color: "black", textAlign: "center" }}>
        <h2 className="card-title">Ronda en curso</h2>

        <p style={{ fontSize: "22px", marginTop: "20px" }}>
          Comienza la ronda:
        </p>

        <h1
          style={{
            fontSize: "42px",
            marginTop: "10px",
            color: jugadorInicio.color
          }}
        >
          {jugadorInicio.nombre}
        </h1>

        <button
          className="btn btn-danger"
          style={{ marginTop: "40px" }}
          onClick={onFinalizar}
        >
          Finalizar ronda
        </button>
      </div>
    </div>
  );
}

export default Ronda;

