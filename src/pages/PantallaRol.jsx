import React from "react";

function PantallaRol({ rol, palabra, onListo }) {
  const mensajesRol = {
    inocente: [
      "🧠 Pensá bien qué vas a decir",
      "😎 Disimulá nomás",
      "🤫 No seas tan obvio",
      "🗣️ Decí algo… pero no TODO",
      "👀 Observá a los demás",
      "🎯 Apuntá bien tus palabras",
      "🧠 No la regales",
      "🤥 Todos pueden mentir",
      "😅 Tranquilo, vos podés",
      "🙊 Guardá el secreto",
      "🥦 Entiendanla",
      "🍔 Boeeeeeeeee!"

    ],
    impostor: [
      "😈 Actuá natural",
      "🧠 Improvisá, campeón",
      "😏 Que no se note",
      "🎭 Hacete el boludo",
      "🔥 Jugala de callado",
      "🤡 Hacete el boludo",
      "🤥 Mentí con convicción",
      "🕵️‍♂️ No te dejes atrapar",
      "🤫 Para mentir sos bueno",
      "😢 Menti como te mentia ella",
      "🍔 Boeeeeeeeee!"
    ]
  };

  const mensajeRandom =
    mensajesRol[rol][
      // eslint-disable-next-line react-hooks/purity
      Math.floor(Math.random() * mensajesRol[rol].length)
    ];

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "40px",
        backgroundColor: "#f5f5f5"
      }}
    >
      {/* Mensaje UX */}
      <h2 style={{ color: "#000000ff" }}>{mensajeRandom}</h2>

      {/* Rol */}
      {rol === "inocente" ? (
        <h1 style={{color: "#086300ff", fontSize: "48px" }}>
            {palabra}</h1>
      ) : (
        <h1 style={{ fontSize: "48px", color: "red" }}>
          SOS EL IMPOSTOR 😈
        </h1>
      )}

      {/* Botón */}
      <button className="btn btn-success"
        onClick={onListo}
        style={{
          padding: "15px 30px",
          fontSize: "20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Listo
      </button>
    </div>
  );
}

export default PantallaRol;

/*
export default function PantallaRol({ rol, palabra, onListo }) {
  return (
    <div className="screen" style={{ backgroundColor: "white", color: "black" }}>
      {rol === "impostor" ? (
        <h1 style={{ color: "#d32f2f", fontSize: "3rem" }}>
          SOS EL IMPOSTOR 😈
        </h1>
      ) : (
        <h1 style={{ fontSize: "3rem" }}>{palabra}</h1>
      )}

      <button className="button primary" onClick={onListo}>
        Listo
      </button>
    </div>
  );
}
*/