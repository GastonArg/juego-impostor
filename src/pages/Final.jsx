function Final({ jugadores, onVolverAJugar, onIrAlLobby }) {
  const ordenados = [...jugadores].sort(
    (a, b) => b.puntos - a.puntos
  );

  const primero = ordenados[0];
  const segundo = ordenados[1];
  const tercero = ordenados[2];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🏆 Partida Finalizada 🏆</h1>

      <h2>Podio</h2>

      <div style={{ marginTop: "30px" }}>
        {primero && (
          <h2 style={{ color: "#FFD700" }}>
            🥇 {primero.nombre} — {primero.puntos} pts
          </h2>
        )}

        {segundo && (
          <h3 style={{ color: "#C0C0C0" }}>
            🥈 {segundo.nombre} — {segundo.puntos} pts
          </h3>
        )}

        {tercero && (
          <h4 style={{ color: "#CD7F32" }}>
            🥉 {tercero.nombre} — {tercero.puntos} pts
          </h4>
        )}
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h3>Tabla final</h3>

      <table
        border="1"
        cellPadding="8"
        style={{ margin: "0 auto" }}
      >
        <thead>
          <tr>
            <th>Jugador</th>
            <th>Puntos</th>
          </tr>
        </thead>
        <tbody>
          {ordenados.map((j) => (
            <tr key={j.id}>
              <td>{j.nombre}</td>
              <td>{j.puntos}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "30px" }}>
        <button onClick={onVolverAJugar}>
          🔄 Volver a jugar
        </button>

        <button
          onClick={onIrAlLobby}
          style={{ marginLeft: "10px" }}
        >
          🏠 Ir al lobby
        </button>
      </div>
    </div>
  );
}

export default Final;
