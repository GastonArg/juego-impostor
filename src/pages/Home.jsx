export default function Home({ onNuevaPartida }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>JUEGO DEL IMPOSTOR</h1>
      <button className="btn btn-primary" onClick={onNuevaPartida}>Nueva Partida</button>
    </div>
  );
}
