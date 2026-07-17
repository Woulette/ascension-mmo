import * as Phaser from "phaser";

import { DECOR_TEXTURES, SANCTUARY_DECOR } from "@/game/content/sanctuaryDecor";
import {
  CHUNK_SIZE,
  SANCTUARY_CAMERA_TARGET,
  SANCTUARY_SPAWN,
  TILE_SIZE,
  WORLD_HEIGHT,
  WORLD_PIXEL_HEIGHT,
  WORLD_PIXEL_WIDTH,
  WORLD_WIDTH,
  isRuntimeTerrainTile,
  isWorldTileWalkable,
  terrainFrameFor,
  tileToWorldCenter,
  worldToTile,
} from "@/game/content/sanctuaryWorld";
import type { GridPoint } from "@/game/core/grid";
import { findPath } from "@/game/core/pathfinding";

interface DragState {
  readonly pointerX: number;
  readonly pointerY: number;
  readonly scrollX: number;
  readonly scrollY: number;
  readonly dragged: boolean;
}

interface CloudPlacement {
  readonly tileX: number;
  readonly tileY: number;
  readonly scale: number;
  readonly alpha: number;
  readonly scrollFactor: number;
  readonly flipX?: boolean;
}

const chunkKey = (x: number, y: number): string => `${x}:${y}`;
const DRAG_THRESHOLD = 12;
const STEP_DURATION = 135;

const FAR_CLOUDS: readonly CloudPlacement[] = [
  { tileX: 1, tileY: 7, scale: 1.75, alpha: 0.34, scrollFactor: 0.46 },
  { tileX: 14, tileY: 3, scale: 1.35, alpha: 0.26, scrollFactor: 0.4, flipX: true },
  { tileX: 34, tileY: 6, scale: 1.65, alpha: 0.32, scrollFactor: 0.48, flipX: true },
  { tileX: 47, tileY: 18, scale: 1.5, alpha: 0.3, scrollFactor: 0.44 },
  { tileX: 66, tileY: 7, scale: 1.8, alpha: 0.34, scrollFactor: 0.42, flipX: true },
  { tileX: 76, tileY: 24, scale: 1.55, alpha: 0.3, scrollFactor: 0.48 },
  { tileX: 20, tileY: 42, scale: 1.8, alpha: 0.32, scrollFactor: 0.42 },
  { tileX: 52, tileY: 43, scale: 1.9, alpha: 0.32, scrollFactor: 0.44, flipX: true },
];

const NEAR_CLOUDS: readonly CloudPlacement[] = [
  { tileX: 1, tileY: 14, scale: 1.08, alpha: 0.7, scrollFactor: 0.82 },
  { tileX: 3, tileY: 25, scale: 1.2, alpha: 0.78, scrollFactor: 0.86, flipX: true },
  { tileX: 11, tileY: 32, scale: 1.15, alpha: 0.74, scrollFactor: 0.84 },
  { tileX: 25, tileY: 32, scale: 1.28, alpha: 0.78, scrollFactor: 0.88, flipX: true },
  { tileX: 34, tileY: 17, scale: 1.15, alpha: 0.72, scrollFactor: 0.84 },
  { tileX: 52, tileY: 17, scale: 1.15, alpha: 0.7, scrollFactor: 0.82, flipX: true },
  { tileX: 57, tileY: 40, scale: 1.22, alpha: 0.76, scrollFactor: 0.86 },
  { tileX: 74, tileY: 40, scale: 1.3, alpha: 0.78, scrollFactor: 0.84, flipX: true },
  { tileX: 79, tileY: 27, scale: 1.18, alpha: 0.74, scrollFactor: 0.88 },
];

const depthFromFoot = (baseDepth: number, footY: number): number =>
  baseDepth + Phaser.Math.Clamp(footY / WORLD_PIXEL_HEIGHT, 0, 1) * 0.8;

const mixChannel = (from: number, to: number, amount: number): number =>
  Math.round(from + (to - from) * amount);

const mixColor = (from: readonly [number, number, number], to: readonly [number, number, number], amount: number): number =>
  Phaser.Display.Color.GetColor(
    mixChannel(from[0], to[0], amount),
    mixChannel(from[1], to[1], amount),
    mixChannel(from[2], to[2], amount),
  );

export class WorldScene extends Phaser.Scene {
  private readonly chunks = new Map<string, Phaser.GameObjects.Image[]>();
  private dragState: DragState | null = null;
  private activeChunk: GridPoint = { x: Number.NaN, y: Number.NaN };
  private navigator: Phaser.GameObjects.Container | null = null;
  private navigatorTile: GridPoint = SANCTUARY_SPAWN;
  private movementQueue: GridPoint[] = [];
  private movementTween: Phaser.Tweens.Tween | null = null;

  constructor() {
    super("world");
  }

  preload(): void {
    this.load.spritesheet(
      "sanctuary-terrain",
      "/game/decor/terrain/sanctuary-terrain.png",
      { frameWidth: TILE_SIZE, frameHeight: TILE_SIZE },
    );

    this.load.spritesheet("cloud-mist", "/game/decor/fx/cloud-mist.png", {
      frameWidth: 288,
      frameHeight: 144,
    });
    this.load.image("cloud-puff", "/game/decor/props/cloud-puff.png");
    this.load.image("hero-idle", "/game/characters/hero/idle.png");

    for (const texture of DECOR_TEXTURES) {
      this.load.image(texture.key, texture.url);
    }
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#83c7ee");
    this.cameras.main.setBounds(0, 0, WORLD_PIXEL_WIDTH, WORLD_PIXEL_HEIGHT);
    this.cameras.main.roundPixels = true;

    this.createSkyLayer();
    this.createDecorObjects();
    this.createPlayer();
    this.createDebugLayer();

    const cameraTarget = tileToWorldCenter(SANCTUARY_CAMERA_TARGET);
    this.fitCamera();
    this.cameras.main.centerOn(cameraTarget.x, cameraTarget.y);
    this.syncChunks(true);

    this.input.on(Phaser.Input.Events.POINTER_DOWN, this.startDrag, this);
    this.input.on(Phaser.Input.Events.POINTER_MOVE, this.dragCamera, this);
    this.input.on(Phaser.Input.Events.POINTER_UP, this.finishPointer, this);
    this.scale.on(Phaser.Scale.Events.RESIZE, this.resizeCamera, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.off(Phaser.Input.Events.POINTER_DOWN, this.startDrag, this);
      this.input.off(Phaser.Input.Events.POINTER_MOVE, this.dragCamera, this);
      this.input.off(Phaser.Input.Events.POINTER_UP, this.finishPointer, this);
      this.scale.off(Phaser.Scale.Events.RESIZE, this.resizeCamera, this);
    });

    window.dispatchEvent(new CustomEvent("ascension:ready"));
  }

  update(): void {
    this.syncChunks(false);
  }

  private createSkyLayer(): void {
    const gradientSteps = 18;
    const topColor = [105, 184, 229] as const;
    const bottomColor = [180, 222, 241] as const;
    const stripeHeight = WORLD_PIXEL_HEIGHT / gradientSteps;

    for (let index = 0; index < gradientSteps; index += 1) {
      this.add
        .rectangle(
          0,
          index * stripeHeight,
          WORLD_PIXEL_WIDTH,
          stripeHeight + 2,
          mixColor(topColor, bottomColor, index / (gradientSteps - 1)),
        )
        .setOrigin(0)
        .setDepth(-100);
    }

    this.createCloudBank(FAR_CLOUDS, 1);
    this.createCloudBank(NEAR_CLOUDS, 7);

    const puffs = [
      { x: 4, y: 22, scale: 1.15 },
      { x: 8, y: 28, scale: 0.95 },
      { x: 20, y: 31, scale: 1.05 },
      { x: 31, y: 25, scale: 1.1 },
      { x: 56, y: 35, scale: 1.1 },
      { x: 76, y: 37, scale: 1.15 },
    ];

    puffs.forEach((puff, index) => {
      const cloud = this.add
        .image(puff.x * TILE_SIZE, puff.y * TILE_SIZE, "cloud-puff")
        .setOrigin(0.5)
        .setScale(puff.scale)
        .setAlpha(0.82)
        .setScrollFactor(0.94)
        .setDepth(8);

      this.tweens.add({
        targets: cloud,
        y: cloud.y - 5,
        alpha: 0.9,
        duration: 2400 + index * 170,
        ease: "Sine.InOut",
        yoyo: true,
        repeat: -1,
      });
    });

    const floatingRocks = [
      { x: 2, y: 18, scale: 0.58, flipX: false },
    ];

    floatingRocks.forEach((placement, index) => {
      const rock = this.add
        .image(placement.x * TILE_SIZE, placement.y * TILE_SIZE, "floating-rock")
        .setScale(placement.scale)
        .setFlipX(placement.flipX)
        .setAlpha(0.82)
        .setScrollFactor(0.62)
        .setDepth(3);

      this.tweens.add({
        targets: rock,
        y: rock.y - 7,
        duration: 2800 + index * 310,
        ease: "Sine.InOut",
        yoyo: true,
        repeat: -1,
      });
    });
  }

  private createCloudBank(placements: readonly CloudPlacement[], depth: number): void {
    placements.forEach((placement, index) => {
      const cloud = this.add
        .sprite(
          placement.tileX * TILE_SIZE,
          placement.tileY * TILE_SIZE,
          "cloud-mist",
          index % 4,
        )
        .setOrigin(0.5)
        .setScale(placement.scale)
        .setFlipX(placement.flipX ?? false)
        .setAlpha(placement.alpha)
        .setScrollFactor(placement.scrollFactor)
        .setDepth(depth);

      this.tweens.add({
        targets: cloud,
        x: cloud.x + (placement.flipX ? -10 : 10),
        y: cloud.y - 4,
        alpha: Phaser.Math.Clamp(placement.alpha + 0.08, 0, 1),
        duration: 5200 + index * 230,
        ease: "Sine.InOut",
        yoyo: true,
        repeat: -1,
      });
    });
  }

  private createDecorObjects(): void {
    for (const placement of SANCTUARY_DECOR) {
      const image = this.add
        .image(placement.tileX * TILE_SIZE, placement.tileY * TILE_SIZE, placement.key)
        .setOrigin(placement.originX ?? 0, placement.originY ?? 0)
        .setFlipX(placement.flipX ?? false);

      const footY =
        image.y + image.displayHeight * (1 - (placement.originY ?? 0));
      image.setDepth(depthFromFoot(placement.depth, footY));
    }
  }

  private createPlayer(): void {
    const start = tileToWorldCenter(SANCTUARY_SPAWN);
    const shadow = this.add.ellipse(0, 21, 30, 12, 0x173344, 0.3);
    const hero = this.add
      .image(0, 24, "hero-idle")
      .setOrigin(0.5, 1);

    this.navigator = this.add
      .container(start.x, start.y, [shadow, hero])
      .setDepth(50 + start.y / WORLD_PIXEL_HEIGHT);

    this.tweens.add({
      targets: hero,
      y: 22,
      duration: 1200,
      ease: "Sine.InOut",
      yoyo: true,
      repeat: -1,
    });

    this.publishNavigationState();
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
    const camera = this.cameras.main;
    const currentCenter = {
      x: Number.isFinite(camera.midPoint.x) ? camera.midPoint.x : WORLD_PIXEL_WIDTH / 2,
      y: Number.isFinite(camera.midPoint.y) ? camera.midPoint.y : WORLD_PIXEL_HEIGHT / 2,
    };
    const viewportWidth = Math.max(this.scale.width, 1);
    const viewportHeight = Math.max(this.scale.height, 1);
    const zoom = Phaser.Math.Clamp(
      // Cover the viewport instead of revealing the world-space prefab's
      // production boundary on screens taller or wider than the 16:9 framing.
      Math.max(viewportWidth / 1536, viewportHeight / 864),
      0.45,
      1.15,
    );

    camera.setZoom(zoom);

    const halfWidth = viewportWidth / (zoom * 2);
    const halfHeight = viewportHeight / (zoom * 2);
    const centerX =
      halfWidth * 2 >= WORLD_PIXEL_WIDTH
        ? WORLD_PIXEL_WIDTH / 2
        : Phaser.Math.Clamp(currentCenter.x, halfWidth, WORLD_PIXEL_WIDTH - halfWidth);
    const centerY =
      halfHeight * 2 >= WORLD_PIXEL_HEIGHT
        ? WORLD_PIXEL_HEIGHT / 2
        : Phaser.Math.Clamp(currentCenter.y, halfHeight, WORLD_PIXEL_HEIGHT - halfHeight);

    camera.centerOn(centerX, centerY);
  }

  private resizeCamera(): void {
    this.fitCamera();
    this.activeChunk = { x: Number.NaN, y: Number.NaN };
    this.syncChunks(true);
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
        if (!isRuntimeTerrainTile(point)) continue;

        const image = this.add
          .image(x * TILE_SIZE, y * TILE_SIZE, "sanctuary-terrain", terrainFrameFor(point))
          .setOrigin(0)
          // The cohesive spawn prefab owns its own terrain. Runtime tiles are
          // reserved for the separate eastern island.
          .setDepth(10);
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
      dragged: false,
    };
  }

  private dragCamera(pointer: Phaser.Input.Pointer): void {
    if (!pointer.isDown || !this.dragState) return;

    const deltaX = this.dragState.pointerX - pointer.x;
    const deltaY = this.dragState.pointerY - pointer.y;

    if (
      !this.dragState.dragged &&
      Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD
    ) {
      return;
    }

    if (!this.dragState.dragged) {
      this.dragState = { ...this.dragState, dragged: true };
      this.cameras.main.stopFollow();
    }

    const zoom = this.cameras.main.zoom;
    this.cameras.main.scrollX =
      this.dragState.scrollX + deltaX / zoom;
    this.cameras.main.scrollY =
      this.dragState.scrollY + deltaY / zoom;
  }

  private finishPointer(pointer: Phaser.Input.Pointer): void {
    const shouldMove = this.dragState !== null && !this.dragState.dragged;
    this.dragState = null;

    if (!shouldMove) return;

    this.moveNavigatorTo(worldToTile(pointer.worldX, pointer.worldY));
  }

  private moveNavigatorTo(destination: GridPoint): void {
    if (!this.navigator || this.movementTween || !isWorldTileWalkable(destination)) {
      return;
    }

    const path = findPath(
      {
        width: WORLD_WIDTH,
        height: WORLD_HEIGHT,
        isWalkable: isWorldTileWalkable,
      },
      this.navigatorTile,
      destination,
    );

    if (path.length === 0) return;

    this.movementQueue = [...path];
    this.cameras.main.startFollow(this.navigator, true, 0.08, 0.08);
    this.walkNextStep();
  }

  private walkNextStep(): void {
    const marker = this.navigator;
    const next = this.movementQueue.shift();

    if (!marker || !next) {
      this.movementTween = null;
      this.publishNavigationState();
      return;
    }

    const target = tileToWorldCenter(next);
    this.movementTween = this.tweens.add({
      targets: marker,
      x: target.x,
      y: target.y,
      duration: STEP_DURATION,
      ease: "Linear",
      onUpdate: () => {
        marker.setDepth(50 + marker.y / WORLD_PIXEL_HEIGHT);
      },
      onComplete: () => {
        this.navigatorTile = next;
        this.movementTween = null;
        this.publishNavigationState();
        this.walkNextStep();
      },
    });

    this.publishNavigationState();
  }

  private publishNavigationState(): void {
    const debugWindow = window as typeof window & {
      __ASCENSION_DEBUG__?: {
        readonly tile: GridPoint;
        readonly queuedSteps: number;
        readonly moving: boolean;
      };
    };

    debugWindow.__ASCENSION_DEBUG__ = {
      tile: { ...this.navigatorTile },
      queuedSteps: this.movementQueue.length,
      moving: this.movementTween !== null,
    };

    // A DOM-readable mirror lets automated visual QA verify the real tile
    // reached inside the canvas without adding any visible debug interface.
    document.documentElement.dataset.ascensionTile =
      `${this.navigatorTile.x},${this.navigatorTile.y}`;
    document.documentElement.dataset.ascensionQueuedSteps =
      String(this.movementQueue.length);
    document.documentElement.dataset.ascensionMoving =
      String(this.movementTween !== null);

    window.dispatchEvent(
      new CustomEvent("ascension:navigation", {
        detail: debugWindow.__ASCENSION_DEBUG__,
      }),
    );
  }
}
