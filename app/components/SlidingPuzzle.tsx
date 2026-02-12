"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ROWS = 3;
const COLS = 3;
const SIZE = ROWS * COLS; // 9
const EMPTY = 0;

// Solved: tiles 1..8 in order, empty at last
const SOLVED = Array.from({ length: SIZE }, (_, i) => (i === SIZE - 1 ? EMPTY : i + 1));

const PUZZLE_IMAGE = "/puzzle-image.jpg";

function getNeighbors(index: number): number[] {
  const r = Math.floor(index / COLS);
  const c = index % COLS;
  const out: number[] = [];
  if (c > 0) out.push(index - 1);
  if (c < COLS - 1) out.push(index + 1);
  if (r > 0) out.push(index - COLS);
  if (r < ROWS - 1) out.push(index + COLS);
  return out;
}

function shuffleBoard(): number[] {
  const board = [...SOLVED];
  let emptyIndex = SIZE - 1;
  const steps = 100;
  for (let i = 0; i < steps; i++) {
    const neighbors = getNeighbors(emptyIndex);
    const next = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[emptyIndex], board[next]] = [board[next], board[emptyIndex]];
    emptyIndex = next;
  }
  return board;
}

function isSolved(board: number[]): boolean {
  return board.every((val, i) => val === SOLVED[i]);
}

type Props = { onSolve: () => void };

export function SlidingPuzzle({ onSolve }: Props) {
  const [board, setBoard] = useState<number[]>(SOLVED);
  const [imageError, setImageError] = useState(false);
  const hasShuffledRef = useRef(false);

  // Shuffle only on client to avoid hydration mismatch (server vs client random)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setBoard(shuffleBoard());
      hasShuffledRef.current = true;
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Detect missing puzzle image (e.g. user hasn't added public/puzzle-image.jpg yet)
  useEffect(() => {
    const img = new Image();
    img.onerror = () => setImageError(true);
    img.src = PUZZLE_IMAGE;
  }, []);

  // Only trigger onSolve when user actually solves the puzzle (after initial shuffle)
  useEffect(() => {
    if (hasShuffledRef.current && isSolved(board)) onSolve();
  }, [board, onSolve]);

  const move = useCallback((clickedIndex: number) => {
    const value = board[clickedIndex];
    if (value === EMPTY) return;
    const emptyIndex = board.indexOf(EMPTY);
    if (!getNeighbors(emptyIndex).includes(clickedIndex)) return;
    const next = [...board];
    [next[emptyIndex], next[clickedIndex]] = [next[clickedIndex], next[emptyIndex]];
    setBoard(next);
  }, [board]);

  if (imageError) {
    return (
      <div className="rounded-2xl bg-white/90 p-6 text-center shadow-xl dark:bg-black/80">
        <p className="text-red-600 dark:text-red-400">
          Add your photo as <code className="rounded bg-black/10 px-1">public/puzzle-image.jpg</code> to play the puzzle.
        </p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          (PNG or JPG, any size — it will be cropped to a square and split into 3×3.)
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-2xl font-semibold text-rose-900 dark:text-rose-200">
        Put us back together
      </h1>
      <p className="text-sm text-rose-800/80 dark:text-rose-300/80">
        Slide the tiles to solve the puzzle
      </p>
      <div
        className="relative"
        style={{
          width: "min(90vw, 420px)",
          aspectRatio: "1",
        }}
      >
        {/* Shadow of the full picture behind the grid — same scale/position as tiles so it aligns */}
        <div
          className="absolute inset-0 rounded-xl bg-no-repeat"
          style={{
            backgroundImage: `url(${PUZZLE_IMAGE})`,
            backgroundSize: "100% 100%",
            backgroundPosition: "0 0",
            opacity: 0.35,
            filter: "blur(3px)",
          }}
          aria-hidden
        />
        <div
          className="relative grid gap-0.5 rounded-xl bg-black/20 p-1 shadow-lg"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            width: "100%",
            aspectRatio: "1",
          }}
        >
        {board.map((value, index) => {
          const isEmpty = value === EMPTY;
          if (isEmpty) {
            return (
              <div
                key={`empty-${index}`}
                className="rounded-md bg-black/10 dark:bg-white/10"
                style={{ aspectRatio: "1" }}
              />
            );
          }
          const r = Math.floor((value - 1) / COLS);
          const c = (value - 1) % COLS;
          // One image: each tile shows one cell via background position/size
          const bgSize = `${COLS * 100}% ${ROWS * 100}%`;
          const bgPos = `${(c / (COLS - 1)) * 100}% ${(r / (ROWS - 1)) * 100}%`;
          return (
            <button
              key={`${index}-${value}`}
              type="button"
              onClick={() => move(index)}
              className="rounded-md border-0 bg-cover bg-no-repeat transition active:scale-95 touch-manipulation [-webkit-tap-highlight-color:transparent]"
              style={{
                aspectRatio: "1",
                backgroundImage: `url(${PUZZLE_IMAGE})`,
                backgroundSize: bgSize,
                backgroundPosition: bgPos,
              }}
              aria-label={`Move tile ${value}`}
            />
          );
        })}
        </div>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        3×3 — tap a tile next to the empty space to move it
      </p>
      {process.env.NEXT_PUBLIC_DEV_MODE === "true" && (
        <button
          type="button"
          onClick={onSolve}
          className="min-h-[44px] min-w-[44px] rounded-lg border border-rose-300 bg-rose-100 px-4 py-2 text-sm font-medium text-rose-800 transition hover:bg-rose-200 active:scale-95 touch-manipulation [-webkit-tap-highlight-color:transparent] dark:border-rose-700 dark:bg-rose-900/50 dark:text-rose-200 dark:hover:bg-rose-800/50"
        >
          Skip puzzle (dev)
        </button>
      )}
    </div>
  );
}
