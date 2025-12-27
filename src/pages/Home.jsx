import { useState } from "react";
import Modal from "../components/Modal";

export default function Home({ onNuevaPartida }) {
  const [mostrarAyuda, setMostrarAyuda] = useState(false);

  return (
    <div className="page page-center">
      <h1 className="title">JUEGO DEL IMPOSTOR</h1>

      <button
        className="btn btn-primary"
        style={{ marginTop: "30px" }}
        onClick={onNuevaPartida}
      >
        Nueva Partida
      </button>

      <button
        className="btn btn-secondary"
        style={{ marginTop: "20px" }}
        onClick={() => setMostrarAyuda(true)}
      >
        ¿Cómo jugar?
      </button>
      <br />

      {mostrarAyuda && (
        <Modal
          align="center"
          titulo="¿Cómo se juega?"
          onClose={() => setMostrarAyuda(false)}
        >
          <br />  
          <p>
            El juego consiste en descubrir quién es el
            <strong> impostor</strong>.
          </p>

          <ul>
            <li>Cada jugador recibe un rol secreto.</li>
            <li>Los inocentes conocen la palabra.</li>
            <li>El impostor no conoce la palabra.</li>
            <li>
              Por turnos, cada jugador dice una palabra o
              característica relacionada.
            </li>
            <li>Después de algunas rondas, se vota.</li>
            <li>
              Si eliminan a los impostores, ganan los
              inocentes.
            </li>
            <li>
              Si quedan igual cantidad, ganan los impostores.
            </li>
          </ul>
          <br />
          <p className="text-muted">
            🚫 No seas pillo, no mires otras pantallas.
          </p>
          <br />
        </Modal>
      )}
    </div>
  );
}
