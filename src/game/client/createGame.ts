import * as Phaser from "phaser";

import { WorldScene } from "./scenes/WorldScene";

export const createGame = (parent: HTMLElement): Phaser.Game =>
  new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: "#101820",
    transparent: false,
    pixelArt: true,
    antialias: false,
    roundPixels: true,
    render: {
      pixelArt: true,
      antialias: false,
      roundPixels: true,
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: "100%",
      height: "100%",
    },
    input: {
      activePointers: 3,
      touch: {
        capture: true,
      },
    },
    scene: [WorldScene],
  });
