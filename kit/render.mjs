import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { drawSpec, registerPlugin, validateAnimSpec } from "animspec";
import puppet from "@animspec/puppet";

registerPlugin(puppet);
const mood = process.argv[2] ?? "hello";
if (!["hello", "curious", "excited"].includes(mood))
  throw Error("Try hello, curious or excited.");
const input = JSON.parse(readFileSync(mood + ".json", "utf8"));
const bytes = readFileSync("pip.png");
const png = await loadImage(bytes);
const sha256 = createHash("sha256").update(bytes).digest("hex");
if (process.argv.includes("--update-art")) {
  input.assets.pip = { sha256, width: png.width, height: png.height };
  writeFileSync(mood + ".json", JSON.stringify(input, null, 2) + "\n");
}
const asset = input.assets.pip;
if (
  sha256 !== asset.sha256 ||
  asset.width !== png.width ||
  asset.height !== png.height
)
  throw Error(
    "Artwork changed. Check it, then run npm start -- " +
      mood +
      " --update-art",
  );
const { spec, valid, errors, dropped } = validateAnimSpec(input);
if (!valid || errors.length || dropped.length)
  throw Error(JSON.stringify({ errors, dropped }));
const dims = {
  width: 2 * Math.max(1, Math.round((350 * png.width) / png.height)),
  height: 700,
};
if (dims.width > 4096) throw Error("Choose a less panoramic image.");
const ctx = createCanvas(dims.width, dims.height).getContext("2d");
const values = new Float64Array(8).fill(0.5);
function render(index) {
  const frame = {
    index,
    t: index / 30,
    values,
    spectrum: values,
    amplitude: 0.5,
    energy: 0.5,
  };
  drawSpec(ctx, dims, frame, spec, {
    creative: true,
    seed: 27,
    reducedFlicker: true,
    assets: { pip: png },
    onLayerError: (_, e) => {
      throw e;
    },
  });
  return ctx.canvas.toBuffer("image/png");
}
const dir = "frames/" + mood;
mkdirSync(dir, { recursive: true });
const first = render(0);
for (let i = 0; i < 120; i++) {
  const frame = render(i);
  if (i === 15 && first.equals(frame))
    throw Error("No visible movement at frame 15. Inspect the rig.");
  writeFileSync(dir + "/" + String(i).padStart(3, "0") + ".png", frame);
}
if (!first.equals(render(0))) throw Error("Frame 0 changed when repeated.");
if (!first.equals(render(120)))
  throw Error("Frame 120 does not match frame 0. Check loop periods.");
console.log(
  "Rendered 120 frames to " + dir + ". Repeat and loop checks passed.",
);
