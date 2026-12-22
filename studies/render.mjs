// Run with Node.js 22+ from this directory. No browser or remote assets needed.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { drawSpec, registerPlugin, validateAnimSpec } from "animspec";
import puppet from "@animspec/puppet";

const id = process.argv[2] ?? "ember";
if (!["ember", "clover", "lumi"].includes(id))
  throw Error("Choose ember, clover or lumi.");
const raw = JSON.parse(readFileSync(id + ".json", "utf8"));
if (process.argv.includes("--repaint")) {
  const artwork = createCanvas(960, 1120);
  artwork
    .getContext("2d")
    .drawImage(await loadImage(readFileSync(id + ".svg")), 0, 0);
  const bytes = artwork.toBuffer("image/png");
  writeFileSync(id + ".png", bytes);
  raw.assets[id] = {
    width: 960,
    height: 1120,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
  writeFileSync(id + ".json", JSON.stringify(raw, null, 2) + "\n");
}
registerPlugin(puppet);
const { spec, valid, dropped, errors } = validateAnimSpec(raw);
if (!valid || !spec || errors.length || dropped.length)
  throw Error(JSON.stringify({ errors, dropped }));
const art = readFileSync(id + ".png"),
  img = await loadImage(art);
const { sha256, width, height } = spec.assets[id];
if (
  createHash("sha256").update(art).digest("hex") !== sha256 ||
  width !== img.width ||
  height !== img.height
)
  throw Error("Image does not match its spec.");
const dims = { width: 600, height: 700 };
const canvas = createCanvas(dims.width, dims.height);
const ctx = canvas.getContext("2d");
function render(index) {
  const t = index / 30;
  // Ember's tip receives the same two-second input 150 ms after the base.
  const wave = (u) => 0.5 + 0.5 * Math.sin(Math.PI * u);
  const values = Float64Array.of(wave(t), wave(t - 0.15));
  drawSpec(
    ctx,
    dims,
    { index, t, values, spectrum: values, amplitude: 0.5, energy: 0.5 },
    spec,
    {
      creative: true,
      seed: 27,
      reducedFlicker: true,
      assets: { [id]: img },
      onLayerError: (_, e) => {
        throw e;
      },
    },
  );
  return canvas.toBuffer("image/png");
}
const out = "frames/" + id;
mkdirSync(out, { recursive: true });
const first = render(0);
for (let i = 0; i < 120; i++) {
  const bytes = render(i);
  if (i === 15 && bytes.equals(first)) throw Error("No movement by frame 15.");
  writeFileSync(out + "/" + String(i).padStart(3, "0") + ".png", bytes);
}
if (!first.equals(render(0))) throw Error("Repeated start frame changed.");
if (!first.equals(render(120)))
  throw Error("Loop endpoint differs from the start.");
console.log(id + " passed motion, repeat and four-second loop checks.");
