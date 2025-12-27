function Lobby({
  jugadores,
  setJugadores,
  categoria,
  setCategoria,
  onVolver,
  onComenzar
}) {
  /* ===============================
     MANEJO DE JUGADORES
  =============================== */

  const cambiarNombre = (id, nuevoNombre) => {
    setJugadores(
      jugadores.map((j) =>
        j.id === id ? { ...j, nombre: nuevoNombre } : j
      )
    );
  };

  const cambiarColor = (id, nuevoColor) => {
    setJugadores(
      jugadores.map((j) =>
        j.id === id ? { ...j, color: nuevoColor } : j
      )
    );
  };

  const agregarJugador = () => {
    setJugadores([
      ...jugadores,
      {
        id: Date.now(),
        nombre: `Jugador ${jugadores.length + 1}`,
        color: "#000000",
        puntos: 0
      }
    ]);
  };

  const quitarJugador = (id) => {
    if (jugadores.length <= 3) return;
    setJugadores(jugadores.filter((j) => j.id !== id));
  };

  /* ===============================
     RENDER
  =============================== */

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Lobby</h1>

      {/* CATEGORÍA */}
      <h3>Categoría</h3>
      <select style={{ fontSize: "16px", padding: "5px" }}
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="futbol">Jugadores de fútbol</option>
        <option value="famosos">Famosos</option>
        <option value="paises">Paises</option>
        <option value="animales">Animales</option>
        <option value="objetos">Objetos</option>
      </select>

      <hr />

      {/* JUGADORES */}
      <h3>Jugadores ({jugadores.length})</h3>

      {jugadores.map((jugador) => (
        <div key={jugador.id} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            value={jugador.nombre}
            onChange={(e) =>
              cambiarNombre(jugador.id, e.target.value)
            }
          />

          <input
            type="color"
            value={jugador.color}
            onChange={(e) =>
              cambiarColor(jugador.id, e.target.value)
            }
            style={{ marginLeft: "10px" }}
          />

          {jugadores.length > 3 && (
            <button
              onClick={() => quitarJugador(jugador.id)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          )}
        </div>
      ))}

      <button className="btn btn-secondary" onClick={agregarJugador}>➕ Agregar jugador</button>

      <hr />

      {/* BOTONES */}
      <div style={{ marginTop: "20px" }}>
        <button className="btn btn-secondary" onClick={onVolver}>Volver</button>

        <button
            className="btn btn-primary"
            onClick={() => {
                console.log("CLICK EN COMENZAR");
                onComenzar();
            }}
            disabled={jugadores.length < 3}
            style={{ marginLeft: "10px" }}
            >
            Comenzar partida
            </button>

      </div>
    </div>
  );
}

export default Lobby;
