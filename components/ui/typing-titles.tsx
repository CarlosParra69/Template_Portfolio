"use client";

import { useEffect, useState } from "react";
import { nextTyping, type TypingState } from "@/lib/typing";

/** Los títulos tecleados uno tras otro; sin JavaScript queda el primero. */
export function TypingTitles({ titles, className }: { titles: string[]; className?: string }) {
  const [state, setState] = useState<TypingState>({ index: 0, length: titles[0].length, deleting: false });

  useEffect(() => {
    const { next, delay } = nextTyping(state, titles);
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, titles]);

  return (
    <p aria-hidden="true" className={className}>
      <span className="text-rose">$ </span>
      <span data-testid="typed-title">{titles[state.index].slice(0, state.length)}</span>
      <span className="caret" />
    </p>
  );
}
