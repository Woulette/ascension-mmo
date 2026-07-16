"use client";

import { useEffect, useRef } from "react";

export function GameCanvas() {
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let destroyGame: (() => void) | null = null;

    const boot = async (): Promise<void> => {
      const parent = parentRef.current;

      if (!parent) {
        return;
      }

      const { createGame } = await import("@/game/client/createGame");

      if (disposed) {
        return;
      }

      const game = createGame(parent);
      destroyGame = () => game.destroy(true);
    };

    void boot();

    return () => {
      disposed = true;
      destroyGame?.();
    };
  }, []);

  return (
    <div
      ref={parentRef}
      className="game-canvas"
      role="application"
      aria-label="Aperçu exploratoire du décor modulaire d’Ascension MMO"
    />
  );
}
