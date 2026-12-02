// Paleta de datos de AeroScan (gráficos con varias redes o series).
//
// La interfaz usa la paleta monocromática violeta (index.css). Los gráficos son la
// excepción justificada: si cada red se dibuja con un violeta casi igual, el usuario
// no puede distinguir una curva de otra. Por eso las series usan 5 tonos distintos,
// elegidos y ordenados para que:
//   - se distingan entre sí con visión normal (diferencia de color ΔE ≥ 15),
//   - se distingan con daltonismo (deuteranopia, protanopia y tritanopia; ΔE ≥ 8),
//   - tengan contraste de al menos 3:1 sobre el fondo del gráfico (#290854),
//   - no repitan los colores de estado (verde, ámbar y rojo), reservados para
//     "bien", "aviso" y "error".
// Validado con un validador de paletas (luminosidad, croma, daltonismo y contraste).
//
// Regla de uso: los colores se asignan en este orden fijo y nunca se reciclan.
// A partir de la sexta serie, las redes restantes se dibujan en el color neutro
// OTRAS_REDES y se identifican por su etiqueta.

export const SERIES: readonly string[] = [
  '#9887ef', // 1 violeta (cercano a la marca)
  '#00a888', // 2 turquesa
  '#e76624', // 3 naranja
  '#338ced', // 4 azul
  '#e24d8b', // 5 magenta
];

export const OTRAS_REDES = '#7a6a94';

/** Color de la serie n (0, 1, 2...). Después de la quinta, devuelve el neutro. */
export const colorSerie = (indice: number): string =>
  indice >= 0 && indice < SERIES.length ? SERIES[indice] : OTRAS_REDES;
