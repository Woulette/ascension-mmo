import { writeFile } from "node:fs/promises";

const targetUrl = process.argv[2] ?? "http://127.0.0.1:3000";
const outputPath = process.argv[3] ?? "/tmp/ascension-browser-qa.png";
const cdpPort = Number(process.argv[4] ?? 9222);

const pages = await fetch(`http://127.0.0.1:${cdpPort}/json/list`).then((response) =>
  response.json(),
);
const page = pages.find((candidate) => candidate.type === "page");

if (!page?.webSocketDebuggerUrl) {
  throw new Error("Aucune page Chromium contrôlable n’a été trouvée.");
}

const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let nextId = 1;
const pending = new Map();
const browserErrors = [];

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);

  if (message.id) {
    const operation = pending.get(message.id);
    if (!operation) return;
    pending.delete(message.id);
    if (message.error) operation.reject(new Error(message.error.message));
    else operation.resolve(message.result);
    return;
  }

  if (message.method === "Runtime.exceptionThrown") {
    browserErrors.push(message.params.exceptionDetails.text);
  }

  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    browserErrors.push(message.params.entry.text);
  }
});

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = nextId;
    nextId += 1;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 874,
  height: 402,
  deviceScaleFactor: 1,
  mobile: true,
  screenWidth: 874,
  screenHeight: 402,
});
await send("Page.navigate", { url: targetUrl });
await new Promise((resolve) => setTimeout(resolve, 5000));

const inspection = await send("Runtime.evaluate", {
  expression: `JSON.stringify({
    title: document.title,
    bodyText: document.body.innerText.trim(),
    canvasCount: document.querySelectorAll("canvas").length,
    canvasSize: Array.from(document.querySelectorAll("canvas")).map((canvas) => ({
      width: canvas.width,
      height: canvas.height,
      clientWidth: canvas.clientWidth,
      clientHeight: canvas.clientHeight,
    })),
    errorOverlay: Boolean(document.querySelector("[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay")),
    loadingVisible: getComputedStyle(document.querySelector(".loading-screen")).opacity,
  })`,
  returnByValue: true,
});

const screenshot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: false,
  fromSurface: true,
});
await writeFile(outputPath, Buffer.from(screenshot.data, "base64"));

const canvasCapture = await send("Runtime.evaluate", {
  expression: "document.querySelector('canvas')?.toDataURL('image/png') ?? ''",
  returnByValue: true,
});
const canvasOutputPath = outputPath.replace(/\.png$/i, ".canvas.png");
const canvasData = canvasCapture.result.value.replace(/^data:image\/png;base64,/, "");
await writeFile(canvasOutputPath, Buffer.from(canvasData, "base64"));

await send("Input.dispatchMouseEvent", {
  type: "mousePressed",
  x: 720,
  y: 210,
  button: "left",
  clickCount: 1,
});
await send("Input.dispatchMouseEvent", {
  type: "mouseMoved",
  x: 120,
  y: 210,
  button: "left",
  buttons: 1,
});
await send("Input.dispatchMouseEvent", {
  type: "mouseReleased",
  x: 120,
  y: 210,
  button: "left",
  clickCount: 1,
});
await new Promise((resolve) => setTimeout(resolve, 1200));

const eastCanvasCapture = await send("Runtime.evaluate", {
  expression: "document.querySelector('canvas')?.toDataURL('image/png') ?? ''",
  returnByValue: true,
});
const eastCanvasOutputPath = outputPath.replace(/\.png$/i, ".east.canvas.png");
const eastCanvasData = eastCanvasCapture.result.value.replace(
  /^data:image\/png;base64,/,
  "",
);
await writeFile(eastCanvasOutputPath, Buffer.from(eastCanvasData, "base64"));
socket.close();

console.log(
  JSON.stringify(
    {
      inspection: JSON.parse(inspection.result.value),
      browserErrors,
      screenshot: outputPath,
      canvasScreenshot: canvasOutputPath,
      eastCanvasScreenshot: eastCanvasOutputPath,
    },
    null,
    2,
  ),
);
