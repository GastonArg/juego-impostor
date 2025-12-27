export function asignarRoles(jugadores, palabra) {
  const total = jugadores.length;
  let impostores = Math.floor(total / 3);
  if (impostores < 1) impostores = 1;

  const indices = [...Array(total).keys()]
    .sort(() => Math.random() - 0.5)
    .slice(0, impostores);

  return jugadores.map((j, i) => ({
    ...j,
    rol: indices.includes(i) ? "impostor" : "inocente",
    palabra: indices.includes(i) ? null : palabra
  }));
}
