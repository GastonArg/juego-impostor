export default function Ronda({ onFinalizar }) {
  return (
    <div className="screen">
      <h1 className="title">Ronda en curso</h1>

      <button className="button danger" onClick={onFinalizar}>
        Finalizar ronda
      </button>
    </div>
  );
}
