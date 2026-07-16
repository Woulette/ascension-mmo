import * as Phaser from "phaser";

import { DECOR_TEXTURES, SANCTUARY_DECOR } from "@/game/content/sanctuaryDecor";
import {
  CHUNK_SIZE,
  SANCTUARY_CAMERA_TARGET,
  TILE_SIZE,
  WORLD_HEIGHT,
  WORLD_PIXEL_HEIGHT,
  WORLD_PIXEL_WIDTH,
  WORLD_WIDTH,
  isGroundTile,
  isPathTile,
  terrainFrameFor,
  tileToWorldCenter,
  worldToTile,
} from "@/game/content/sanctuaryWorld";
import type { GridPoint } from "@/game/core/grid";

interface DragState {
  readonly pointerX: number;
  readonly pointerY: number;
  readonly scrollX: number;
  readonly scrollY: number;
}

const chunkKey = (x: number, y: number): string => `${x}:${y}`;

export class WorldScene extends Phaser.Scene {
  private readonly chunks = new Map<string, Phaser.GameObjects.Image[]>();
  private dragState: DragState | null = null;
  private activeChunk: GridPoint = { x: Number.NaN, y: Number.NaN };

  constructor() {
    super("world");
  }

  preload(): void {
    this.load.spritesheet(
      "sanctuary-terrain",
      "/game/decor/terrain/sanctuary-terrain.png",
      { frameWidth: TILE_SIZE, frameHeight: TILE_SIZE },
    );

    this.load.spritesheet("waterfall", "/game/decor/fx/waterfall.png", {
      frameWidth: 192,
      frameHeight: 384,
    });
    this.load.spritesheet("cloud-mist", "/game/decor/fx/cloud-mist.png", {
      frameWidth: 288,
      frameHeight: 144,
    });

    for (const texture of DECOR_TEXTURES) {
      this.load.image(texture.key, texture.url);
    }
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#83c7ee");
    this.cameras.main.setBounds(0, 0, WORLD_PIXEL_WIDTH, WORLD_PIXEL_HEIGHT);
    this.cameras.main.roundPixels = true;

    this.createAnimations();
    this.createSkyLayer();
    this.createWaterfalls();
    this.createDecorObjects();
    this.createDebugLayer();

    const cameraTarget = tileToWorldCenter(SANCTUARY_CAMERA_TARGET);
    this.fitCamera();
    this.cameras.main.centerOn(cameraTarget.x, cameraTarget.y);
    this.syncChunks(true);

    this.input.on(Phaser.Input.Events.POINTER_DOWN, this.startDrag, this);
    this.input.on(Phaser.Input.Events.POINTER_MOVE, this.dragCamera, this);
    this.input.on(Phaser.Input.Events.POINTER_UP, this.stopDrag, this);
    this.scale.on(Phaser.Scale.Events.RESIZE, this.fitCamera, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.off(Phaser.Input.Events.POINTER_DOWN, this.startDrag, this);
      this.input.off(Phaser.Input.Events.POINTER_MOVE, this.dragCamera, this);
      this.input.off(Phaser.Input.Events.POINTER_UP, this.stopDrag, this);
      this.scale.off(Phaser.Scale.Events.RESIZE, this.fitCamera, this);
    });

    window.dispatchEvent(new CustomEvent("ascension:ready"));
  }

  update(): void {
    this.syncChunks(false);
  }

  private createAnimations(): void {
    if (!this.anims.exists("waterfall-flow")) {
      this.anims.create({
        key: "waterfall-flow",
        frames: this.anims.generateFrameNumbers("waterfall", { start: 0, end: 3 }),
        frameRate: 7,
        repeat: -1,
      });
    }

    if (!this.anims.exists("cloud-drift")) {
      this.anims.create({
        key: "cloud-drift",
        frames: this.anims.generateFrameNumbers("cloud-mist", { start: 0, end: 3 }),
        frameRate: 3,
        repeat: -1,
      });
    }
  }

  private createSkyLayer(): void {
    const farClouds = [
      { x: 5, y: 7, flipX: false },
      { x: 31, y: 5, flipX: true },
      { x: 49, y: 17, flipX: false },
      { x: 72, y: 9, flipX: true },
    ];

    for (const cloud of farClouds) {
      this.add
        .sprite(cloud.x * TILE_SIZE, cloud.y * TILE_SIZE, "cloud-mist", cloud.x % 4)
        .setOrigin(0.5)
        .setFlipX(cloud.flipX)
        .setDepth(1)
        .setAlpha(0.82)
        .play("cloud-drift");
    }

    this.add.image(2 * TILE_SIZE, 18 * TILE_SIZE, "floating-rock").setDepth(2);
    this.add.image(37 * TILE_SIZE, 10 * TILE_SIZE, "floating-rock").setDepth(2).setFlipX(true);
  }

  private createWaterfalls(): void {
    const waterfalls = [
      { x: 5, y: 14 },
      { x: 31, y: 13 },
      { x: 59, y: 31 },
    ];

    for (const waterfall of waterfalls) {
      this.add
        .sprite(waterfall.x * TILE_SIZE, waterfall.y * TILE_SIZE, "waterfall", 0)
        .setOrigin(0.5, 0)
        .setDepth(4)
        .play("waterfall-flow");
    }
  }

  private createDecorObjects(): void {
    for (const placement of SANCTUARY_DECOR) {
      this.add
        .image(placement.tileX * TILE_SIZE, placement.tileY * TILE_SIZE, placement.key)
        .setOrigin(placement.originX ?? 0, placement.originY ?? 0)
        .setFlipX(placement.flipX ?? false)
        .setDepth(placement.depth);
    }
  }

  private createDebugLayer(): void {
    if (!new URLSearchParams(window.location.search).has("debug")) {
      return;
    }

    const graphics = this.add.graphics().setDepth(90);
    graphics.lineStyle(1, 0x163040, 0.24);

    for (let x = 0; x <= WORLD_WIDTH; x += 1) {
      graphics.lineBetween(x * TILE_SIZE, 0, x * TILE_SIZE, WORLD_PIXEL_HEIGHT);
    }

    for (let y = 0; y <= WORLD_HEIGHT; y += 1) {
      graphics.lineBetween(0, y * TILE_SIZE, WORLD_PIXEL_WIDTH, y * TILE_SIZE);
    }

  }

  private fitCamera(): void {
    const viewportWidth = Math.max(this.scale.width, 1);
    const viewportHeight = Math.max(this.scale.height, 1);
    const zoom = Phaser.Math.Clamp(
      Math.min(viewportWidth / 1536, viewportHeight / 864),
      0.45,
      1.15,
    );

    this.cameras.main.setZoom(zoom);
  }

  private syncChunks(force: boolean): void {
    const center = this.cameras.main.midPoint;
    const centerTile = worldToTile(center.x, center.y);
    const nextChunk = {
      x: Math.floor(centerTile.x / CHUNK_SIZE),
      y: Math.floor(centerTile.y / CHUNK_SIZE),
    };

    if (!force && nextChunk.x === this.activeChunk.x && nextChunk.y === this.activeChunk.y) {
      return;
    }

    this.activeChunk = nextChunk;

    for (let chunkY = nextChunk.y - 1; chunkY <= nextChunk.y + 1; chunkY += 1) {
      for (let chunkX = nextChunk.x - 1; chunkX <= nextChunk.x + 1; chunkX += 1) {
        this.loadChunk(chunkX, chunkY);
      }
    }

    for (const [key, images] of this.chunks) {
      const [chunkX, chunkY] = key.split(":").map(Number);
      if (Math.abs(chunkX - nextChunk.x) <= 2 && Math.abs(chunkY - nextChunk.y) <= 2) {
        continue;
      }

      for (const image of images) image.destroy();
      this.chunks.delete(key);
    }
  }

  private loadChunk(chunkX: number, chunkY: number): void {
    const key = chunkKey(chunkX, chunkY);
    if (this.chunks.has(key)) return;

    const rawXMin = chunkX * CHUNK_SIZE;
    const rawYMin = chunkY * CHUNK_SIZE;
    const xMin = Math.max(rawXMin, 0);
    const yMin = Math.max(rawYMin, 0);
    const xMax = Math.min(rawXMin + CHUNK_SIZE, WORLD_WIDTH);
    const yMax = Math.min(rawYMin + CHUNK_SIZE, WORLD_HEIGHT);

    if (xMin >= xMax || yMin >= yMax) return;

    const images: Phaser.GameObjects.Image[] = [];

    for (let y = yMin; y < yMax; y += 1) {
      for (let x = xMin; x < xMax; x += 1) {
        const point = { x, y };
        if (!isGroundTile(point) && !isPathTile(point)) continue;

        const image = this.add
          .image(x * TILE_SIZE, y * TILE_SIZE, "sanctuary-terrain", terrainFrameFor(point))
          .setOrigin(0)
          .setDepth(isPathTile(point) ? 14 : 10);
        images.push(image);
      }
    }

    this.chunks.set(key, images);
  }

  private startDrag(pointer: Phaser.Input.Pointer): void {
    this.dragState = {
      pointerX: pointer.x,
      pointerY: pointer.y,
      scrollX: this.cameras.main.scrollX,
      scrollY: this.cameras.main.scrollY,
    };
  }

  private dragCamera(pointer: Phaser.Input.Pointer): void {
    if (!pointer.isDown || !this.dragState) return;

    const zoom = this.cameras.main.zoom;
    this.cameras.main.scrollX =
      this.dragState.scrollX + (this.dragState.pointerX - pointer.x) / zoom;
    this.cameras.main.scrollY =
      this.dragState.scrollY + (this.dragState.pointerY - pointer.y) / zoom;
  }

  private stopDrag(): void {
    this.dragState = null;
  }
}
