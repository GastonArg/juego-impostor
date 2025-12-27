import { useState } from "react";
import { categorias } from "./data/categorias";

// Pantallas
import Home from "./pages/Home";
import Lobby from "./pages/Lobby";
import TurnoJugador from "./pages/TurnoJugador";
import PantallaRol from "./pages/PantallaRol";
import Ronda from "./pages/Ronda";
import Resultado from "./pages/Resultado";
import Final from "./pages/Final";

function App() {
  /* ===============================
     ESTADOS GENERALES
  =============================== */

  // Navegación
  const [pantalla, setPantalla] = useState("home");

  // Jugadores base (configurados en el lobby)
  const [jugadores, setJugadores] = useState([
    { id: 1, nombre: "Jugador 1", color: "#1976d2", puntos: 0 },
    { id: 2, nombre: "Jugador 2", color: "#d32f2f", puntos: 0 },
    { id: 3, nombre: "Jugador 3", color: "#00c853", puntos: 0 }
  ]);

  // Jugadores con rol asignado (secreto)
  const [jugadoresConRol, setJugadoresConRol] = useState([]);

  // Índice del jugador que está viendo su rol
  const [indiceJugador, setIndiceJugador] = useState(0);

  // Categoría y palabra de la ronda
  const [categoria, setCategoria] = useState("futbol");
  const [palabra, setPalabra] = useState("");

  /* ===============================
     FUNCIONES DEL JUEGO
  =============================== */

  const asignarRoles = () => {
  const total = jugadores.length;

  let cantidadImpostores = Math.floor(total / 3);
  if (cantidadImpostores < 1) cantidadImpostores = 1;

  // Palabra según categoría
  const palabrasCategoria = categorias[categoria] || categorias.futbol;
  const palabraElegida =
    palabrasCategoria[
      Math.floor(Math.random() * palabrasCategoria.length)
    ];

  setPalabra(palabraElegida);

  // 🔥 ELEGIR IMPOSTORES AL AZAR (BIEN)
  const ids = jugadores.map((j) => j.id);

  const impostoresIds = ids
    .sort(() => Math.random() - 0.5)
    .slice(0, cantidadImpostores);

  const nuevos = jugadores.map((j) => ({
    ...j,
    rol: impostoresIds.includes(j.id) ? "impostor" : "inocente"
  }));

  // Mezclamos solo para el orden de visualización
  const ordenVisual = [...nuevos].sort(() => Math.random() - 0.5);

  setJugadoresConRol(ordenVisual);
};


  const jugadorActual = jugadoresConRol[indiceJugador] || null;

  /* ===============================
     RENDER
  =============================== */

  return (
    <>
      {/* HOME */}
      {pantalla === "home" && (
        <Home onNuevaPartida={() => setPantalla("lobby")} />
      )}

      {/* LOBBY */}
      {pantalla === "lobby" && (
        <Lobby
          jugadores={jugadores}
          setJugadores={setJugadores}
          categoria={categoria}
          setCategoria={setCategoria}
          onVolver={() => setPantalla("home")}
          onComenzar={() => {
            asignarRoles();
            setIndiceJugador(0);
            setPantalla("turno");
          }}
        />

      )}

      {/* TURNO DE JUGADOR */}
      {pantalla === "turno" && jugadorActual && (
        <TurnoJugador
            jugador={jugadorActual}
            onSiguiente={() => setPantalla("rol")}
        />
      )}

      {/* PANTALLA DE ROL */}
      {pantalla === "rol" && jugadorActual && (
        <PantallaRol
          rol={jugadorActual.rol}
          palabra={palabra}
          onListo={() => {
            if (indiceJugador < jugadoresConRol.length - 1) {
              setIndiceJugador(indiceJugador + 1);
              setPantalla("turno");
            } else {
              setPantalla("ronda");
            }
          }}
        />
      )}

      {/* RONDA */}
      {pantalla === "ronda" && (
        
        <Ronda
          jugadores={jugadoresConRol}
          onFinalizar={() => setPantalla("resultado")} />
      )}

      {/* RESULTADOS */}
      {pantalla === "resultado" && (
  <Resultado
    jugadores={jugadores}
    setJugadores={setJugadores}
    jugadoresConRol={jugadoresConRol}
    onOtraRonda={() => {
      asignarRoles();
      setIndiceJugador(0);
      setPantalla("turno");
    }}
    onFinalizar={() => setPantalla("final")}
  />
)}


      {pantalla === "final" && (
  <Final
    jugadores={jugadores}
    onVolverAJugar={() => {
      asignarRoles();
      setIndiceJugador(0);
      setPantalla("turno");
    }}
    onIrAlLobby={() => {
      setJugadores(
        jugadores.map((j) => ({ ...j, puntos: 0 }))
      );
      setPantalla("lobby");
    }}
  />
)}

    </>
  );
}

export default App;
