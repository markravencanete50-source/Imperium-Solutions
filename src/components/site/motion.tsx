"use client";

import { useState } from "react";

// Small client side motion pieces: counting figures and text that rolls when it changes.


/** A figure, shown at its real value. (It used to count up; that showed wrong numbers mid animation.) */
export function CountUp({
  value,
  suffix = "",
  plain = false,
  className,
}: {
  value: number;
  suffix?: string;
  plain?: boolean;
  delayMs?: number;
  className?: string;
}) {
  return <span className={className}>{(plain ? String(value) : value.toLocaleString("en-US")) + suffix}</span>;
}

/** Text that rolls to its new value. */
export function SwapText({ text, className, id }: { text: string; className?: string; id?: string }) {
  const [state, setState] = useState({ cur: text, old: null as string | null, n: 0 });

  if (text !== state.cur) {
    // Derive during render so the old and new values swap in the same frame.
    setState({ cur: text, old: state.cur, n: state.n + 1 });
  }

  return (
    <span className={`swap${className ? ` ${className}` : ""}`} id={id}>
      {state.old !== null ? (
        <span key={`o${state.n}`} className="s-out" aria-hidden="true">
          {state.old}
        </span>
      ) : null}
      <span key={`i${state.n}`} className={state.n ? "s-in" : undefined}>
        {state.cur}
      </span>
    </span>
  );
}
