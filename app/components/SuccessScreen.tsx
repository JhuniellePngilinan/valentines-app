"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const CONFETTI_LOTTIE = "/Confetti.lottie";

export function SuccessScreen() {
  return (
    <div className="relative flex min-h-[80vh] w-full flex-col items-center justify-center">
      {/* Confetti Lottie background — pointer-events-none so touches hit content */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <DotLottieReact
          src={CONFETTI_LOTTIE}
          loop
          autoplay
          className="h-full w-full"
          style={{ width: "100%", height: "100%" }}
          layout={{ fit: "cover" }}
        />
        <div className="absolute inset-0 bg-white/50 dark:bg-black/40" aria-hidden />
      </div>
      {/* Content on top — touch-friendly */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-5 rounded-2xl bg-white/95 px-8 py-10 shadow-xl dark:bg-black/90 touch-manipulation">
        <p className="text-4xl" aria-hidden>💕</p>
        <h2 className="text-center text-2xl font-semibold text-rose-900 dark:text-rose-100 sm:text-3xl">
          You said yes!
        </h2>
        <p className="text-center text-lg text-rose-700 dark:text-rose-300">
          Happy Valentine&apos;s Day, my love. I love you.
        </p>
        <p className="text-center text-lg text-rose-700 dark:text-rose-300">
          I&apos;ve set up a little dinner date for us can&apos;t wait to see you. 🍽️✨
        </p>
        <p className="text-center text-base text-rose-600 dark:text-rose-400">
          Dress up a bit and wear something nice 👗👠
        </p>
        <div className="w-full space-y-2 rounded-xl bg-rose-50/80 px-4 py-3 dark:bg-rose-950/30">
          <p className="text-center text-sm font-medium text-rose-800 dark:text-rose-200">
            ⌚ <strong>When:</strong> 6pm
          </p>
          <p className="text-center text-sm text-rose-700 dark:text-rose-300">
            📍 <strong>Where:</strong> Unit 1&2 Lot 9&11, Taysan Building, Rosewood Park Homes, Fil-Am Friendship Hwy, Cutcut, Angeles, 2009 Pampanga
          </p>
        </div>
      </div>
    </div>
  );
}
