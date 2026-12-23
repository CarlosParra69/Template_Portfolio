// Máquina de escribir: escribe un título, lo sostiene, lo borra y pasa al siguiente.
export type TypingState = { index: number; length: number; deleting: boolean };

/** Milisegundos antes de cada paso. */
export const TYPING = { type: 75, erase: 35, hold: 1800, pause: 350 };

export function nextTyping({ index, length, deleting }: TypingState, titles: string[]) {
  const full = length === titles[index].length;
  if (!deleting && !full) return { next: { index, length: length + 1, deleting }, delay: TYPING.type };
  if (!deleting) return { next: { index, length, deleting: true }, delay: TYPING.hold };
  if (length > 0) return { next: { index, length: length - 1, deleting }, delay: TYPING.erase };
  return { next: { index: (index + 1) % titles.length, length: 0, deleting: false }, delay: TYPING.pause };
}
