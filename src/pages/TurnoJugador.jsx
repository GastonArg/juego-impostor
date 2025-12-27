import React from "react";
import { mensajesAntiTrampa } from "../utils/Mensajes";

function TurnoJugador({ jugador, onSiguiente }) {
  // Protección por si llega null (evita pantalla blanca)
  if (!jugador) return null;

  // Mensaje random UX
  const mensajeRandom =
    mensajesAntiTrampa[
      // eslint-disable-next-line react-hooks/purity
      Math.floor(Math.random() * mensajesAntiTrampa.length)
    ];

  return (
    <div
      style={{
        backgroundColor: jugador.color || "#222",
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "40px",
        boxSizing: "border-box",
        color: "white",
        textAlign: "center"
      }}
    >
      {/* Mensaje anti-trampa */}
      <h2 style={{ margin: 0 }}>{mensajeRandom}</h2>

      {/* Nombre del jugador */}
      <h1 style={{ textShadow: "0 4px 10px rgba(0,0,0,0.4)" }}>
        Turno de {jugador.nombre}
      </h1>

      {/* Botón */}
      <button className="btn btn-primary"
        onClick={onSiguiente}
        style={{
          padding: "15px 40px",
          fontSize: "22px",
          borderRadius: "12px",
          border: "none",
          cursor: "pointer",
          backgroundColor: "#fff",
          color: "#000",
          fontWeight: "bold"
        }}
      >
        Siguiente
      </button>
    </div>
  );
}

export default TurnoJugador;
