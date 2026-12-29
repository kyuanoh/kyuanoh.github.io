// Fixed-width layout scaled to the device screen.
const baseViewportWidth = 1000;
const initialScale = Math.min(1, window.screen.width / baseViewportWidth);
const viewportMeta = document.createElement("meta");

viewportMeta.name = "viewport";
viewportMeta.content = `width=${baseViewportWidth}, initial-scale=${initialScale}, minimum-scale=${initialScale}, maximum-scale=5`;

document.head.appendChild(viewportMeta);
