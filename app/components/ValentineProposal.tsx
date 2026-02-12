"use client";

import { useCallback, useRef, useState } from "react";

type Props = { onYes: () => void };

export function ValentineProposal({ onYes }: Props) {
  const [noPosition, setNoPosition] = useState({ x: 50, y: 60 });
  const [message, setMessage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoAway = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Random position within the card, avoiding center where YES is
    const x = 15 + Math.random() * 60;
    const y = 45 + Math.random() * 35;
    setNoPosition({ x, y });
    const messages = [
      "Nope!",
      "Try again 😏",
      "Over here!",
      "Catch me if you can!",
      "Yes is that way →",
      "Not this one!",
    ];
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[320px] w-full max-w-md flex-col items-center justify-center rounded-2xl bg-white/95 px-6 py-8 shadow-xl dark:bg-black/90"
    >
      <h2 className="text-center text-2xl font-semibold text-rose-900 dark:text-rose-100 sm:text-3xl">
        Will you be my Valentine&apos;s?
      </h2>
      <div className="relative mt-10 flex min-h-[120px] w-full flex-col items-center justify-center gap-4">
        <button
          type="button"
          onClick={onYes}
          className="relative z-10 min-h-[48px] min-w-[120px] rounded-full bg-rose-500 px-8 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-rose-600 active:scale-95 touch-manipulation [-webkit-tap-highlight-color:transparent]"
        >
          YES
        </button>
        <button
          type="button"
          onMouseEnter={moveNoAway}
          onTouchStart={moveNoAway}
          onFocus={moveNoAway}
          onClick={moveNoAway}
          className="absolute min-h-[48px] min-w-[80px] rounded-full border-2 border-rose-300 bg-white px-6 py-2.5 text-lg font-medium text-rose-700 transition active:scale-95 touch-manipulation [-webkit-tap-highlight-color:transparent] dark:border-rose-600 dark:bg-zinc-800 dark:text-rose-300"
          style={{
            left: `${noPosition.x}%`,
            top: `${noPosition.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          No
        </button>
      </div>
      {message && (
        <p className="mt-2 text-center text-sm font-medium text-rose-600 dark:text-rose-400">
          {message}
        </p>
      )}
    </div>
  );
}
