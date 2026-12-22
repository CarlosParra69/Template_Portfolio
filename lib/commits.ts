/** Porcentajes enteros de dos partes que suman 100: la unidad que sobra va al resto mayor. */
export function share(a: number, b: number): [number, number] {
  const total = a + b;
  if (!total) return [0, 0];
  const exact = [(a / total) * 100, (b / total) * 100];
  const parts: [number, number] = [Math.floor(exact[0]), Math.floor(exact[1])];
  if (parts[0] + parts[1] < 100) parts[exact[0] % 1 >= exact[1] % 1 ? 0 : 1] += 1;
  return parts;
}
