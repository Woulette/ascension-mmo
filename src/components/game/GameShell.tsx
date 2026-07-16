"use client";

import { useEffect, useState } from "react";

import { GameCanvas } from "./GameCanvas";
import { RotateDeviceOverlay } from "./RotateDeviceOverlay";

export function GameShell() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const handleReady = (): void => setReady(true);

    window.addEventListener("ascension:ready", handleReady);

    return () => {
      window.removeEventListener("ascension:ready", handleReady);
    };
  }, []);

  return (
    <main className="game-shell">
      <GameCanvas />
      <div className="loading-screen" data-ready={ready} role="status">
        Assemblage du sanctuaire…
      </div>
      <RotateDeviceOverlay />
    </main>
  );
}
