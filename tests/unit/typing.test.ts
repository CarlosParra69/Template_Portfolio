import { expect, test } from "vitest";
import { nextTyping, TYPING, type TypingState } from "@/lib/typing";

const titles = ["ab", "c"];

test("sostiene, borra, pasa al siguiente y vuelve a empezar", () => {
  let state: TypingState = { index: 0, length: 2, deleting: false };
  const steps: [string, number][] = [];
  for (let i = 0; i < 9; i++) {
    const { next, delay } = nextTyping(state, titles);
    state = next;
    steps.push([titles[state.index].slice(0, state.length), delay]);
  }
  expect(steps).toEqual([
    ["ab", TYPING.hold],
    ["a", TYPING.erase],
    ["", TYPING.erase],
    ["", TYPING.pause],
    ["c", TYPING.type],
    ["c", TYPING.hold],
    ["", TYPING.erase],
    ["", TYPING.pause],
    ["a", TYPING.type],
  ]);
});
