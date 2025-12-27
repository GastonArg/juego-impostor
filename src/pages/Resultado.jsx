import { useState } from "react";

function Resultado({
  jugadores,
  setJugadores,
  jugadoresConRol,
  onOtraRonda,
  onFinalizar
}) {
  // 🔒 Evita puntuar más de una vez
  const [yaPuntuo, setYaPuntuo] = useState(false);

  const sumarPuntos = (ganador) => {
    if (yaPuntuo) return;

    const actualizados = jugadores.map((j) => {
      const conRol = jugadoresConRol.find(
        (jr) => jr.id === j.id
      );

      if (!conRol) return j;

      if (ganador === "inocentes" && conRol.rol === "inocente") {
        return { ...j, puntos: j.puntos + 1 };
      }

      if (ganador === "impostores" && conRol.rol === "impostor") {
        return { ...j, puntos: j.puntos + 3 };
      }

      return j;
    });

    setJugadores(actualizados);
    setYaPuntuo(true); // 🚫 Bloqueo definitivo
  };

  const jugadoresOrdenados = [...jugadores].sort(
    (a, b) => b.puntos - a.puntos
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Resultado de la ronda</h1>

      <h3>¿Quién ganó la ronda?</h3>

      <button className="btn btn-success"
        onClick={() => sumarPuntos("inocentes")}
        disabled={yaPuntuo}
      >
        Ganaron los inocentes (+1)
      </button>

      <button className="btn btn-danger"
        onClick={() => sumarPuntos("impostores")}
        disabled={yaPuntuo}
        style={{ marginLeft: "10px" }}
      >
        Ganaron los impostores (+3)
      </button>

      {yaPuntuo && (
        <p style={{ color: "green", marginTop: "10px" }}>
          ✅ Puntos asignados
        </p>
      )}

      <hr />

      <h3>Tabla de posiciones</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Jugador</th>
            <th>Puntos</th>
          </tr>
        </thead>
        <tbody>
          {jugadoresOrdenados.map((j) => (
            <tr key={j.id}>
              <td>{j.nombre}</td>
              <td>{j.puntos}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button onClick={onOtraRonda}>
        🔄 Otra ronda
      </button>

      <button
        onClick={onFinalizar}
        style={{ marginLeft: "10px" }}
      >
        🏁 Finalizar partida
      </button>
    </div>
  );
}

export default Resultado;
