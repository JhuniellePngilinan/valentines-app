"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Public file: Hearts Lottie Animation.lottie (spaces encoded for URL)
const LOTTIE_SRC = "/Hearts%20Lottie%20Animation.lottie";

export function LottieBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <DotLottieReact
        src={LOTTIE_SRC}
        loop
        autoplay
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
        layout={{ fit: "cover" }}
      />
      {/* Soft overlay so content stays readable */}
      <div
        className="absolute inset-0 bg-white/40 dark:bg-black/30"
        aria-hidden
      />
    </div>
  );
}
