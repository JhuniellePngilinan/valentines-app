"use client";

import { useState } from "react";
import { LottieBackground } from "./components/LottieBackground";
import { SlidingPuzzle } from "./components/SlidingPuzzle";
import { ValentineProposal } from "./components/ValentineProposal";
import { SuccessScreen } from "./components/SuccessScreen";

type Screen = "puzzle" | "proposal" | "success";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("puzzle");

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8">
      {/* Hearts background only on puzzle and proposal — not on success (Confetti there) */}
      {screen !== "success" && <LottieBackground />}
      {/* Content above background so buttons/links are clickable */}
      <div className="relative z-10 flex flex-col items-center">
        {screen === "puzzle" && (
          <SlidingPuzzle onSolve={() => setScreen("proposal")} />
        )}
        {screen === "proposal" && (
          <ValentineProposal onYes={() => setScreen("success")} />
        )}
        {screen === "success" && <SuccessScreen />}
      </div>
    </div>
  );
}
