const $ = (s) => document.querySelector(s);
const clip = $("#clip"),
  play = $("#play");
function button() {
  play.classList.toggle("running", !clip.paused);
  play.setAttribute(
    "aria-label",
    clip.paused ? "Play animation" : "Pause animation",
  );
}
clip.onplay = clip.onpause = button;
play.onclick = () => (clip.paused ? clip.play() : clip.pause());
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  clip.play().catch(button);
const moods = ["hello", "curious", "excited"];
const directions = [
  "A slow head tilt accompanies a quick wave.",
  "One long tilt makes Pip look twice.",
  "A quicker wrist and a springy torso add energy.",
];
const choices = document.querySelectorAll(".moods button");
choices.forEach(
  (choice, i) =>
    (choice.onclick = () => {
      choices.forEach((b, j) =>
        b.setAttribute("aria-pressed", String(j === i)),
      );
      $(".tag").textContent = "Pip  /  0" + (i + 1);
      $("#caption").textContent = directions[i];
      clip.setAttribute(
        "aria-label",
        "Pip the courier robot. " + directions[i],
      );
      clip.src = moods[i] + ".mp4";
      clip.play().catch(button);
    }),
);
const ideas = [
  "A moth delivers a secret at midnight. Its antennae tilt toward the light before its body follows.",
  "A tiny lighthouse waits for a friend. Its lamp dips twice as a boat arrives.",
  "A kettle is trying to keep a surprise quiet. The lid starts to bounce.",
  "A cloud shepherd loses count. One long ear slowly folds in thought.",
  "A snail hears applause. The head bows while the shell stays steady.",
  "A paper dragon catches a breeze. The tail answers a beat after the head.",
  "A night gardener hears the first raindrop. One leaf lifts, waits, then settles.",
];
let idea = 0;
$("#shuffle").onclick = () =>
  ($("#idea").textContent = ideas[idea++ % ideas.length]);

const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  statusLine = $("#status");
const parentBox = $("#parent"),
  nameBox = $("#name"),
  radius = $("#radius");
const sample =
  "spine 0.47 0.70 0.47 0.44 0.13 -;head 0.41 0.43 0.40 0.16 0.15 spine;arm 0.65 0.50 0.75 0.56 0.045 spine;fore 0.75 0.56 0.82 0.42 0.05 arm;hand 0.82 0.42 0.83 0.27 0.074 fore;base 0.47 0.73 0.47 0.90 0.18 -";
let art,
  asset,
  bones = [],
  start = null,
  cursor = null,
  version = 0;
function status(message) {
  statusLine.textContent = message;
}
function draw() {
  if (!art) return;
  const w = canvas.width,
    h = canvas.height,
    s = Math.max(w, h) / 520;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(art, 0, 0, w, h);
  ctx.lineCap = "round";
  function dot(x, y, fill) {
    ctx.beginPath();
    ctx.arc(x * w, y * h, 6 * s, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = "#132e38";
    ctx.lineWidth = 2 * s;
    ctx.stroke();
  }
  for (const line of bones) {
    const [, x, y, u, v] = line.split(" ");
    ctx.beginPath();
    ctx.moveTo(x * w, y * h);
    ctx.lineTo(u * w, v * h);
    ctx.strokeStyle = "#132e38";
    ctx.lineWidth = 8 * s;
    ctx.stroke();
    ctx.strokeStyle = "#bafe75";
    ctx.lineWidth = 4 * s;
    ctx.stroke();
    dot(x, y, "#ffca51");
    dot(u, v, "white");
  }
  if (start) dot(...start, "#f45b37");
  if (cursor) dot(...cursor, "#82bcff");
}
function sync() {
  const old = parentBox.value;
  const names = bones.map((b) => b.split(" ")[0]);
  parentBox.replaceChildren(
    new Option("Root", "-"),
    ...names.map((n) => new Option(n, n)),
  );
  if (names.includes(old)) parentBox.value = old;
  $("#bones").textContent = bones.length
    ? bones.join(";\n")
    : "Your bone list will appear here.";
  status(
    bones.length === 8
      ? "All 8 slots are full. Undo to edit."
      : bones.length + " / 8 bones · Choose a pivot.",
  );
  draw();
}
async function load(file) {
  const session = ++version;
  try {
    if (file && file.size > 16000000)
      throw Error("Please use a PNG smaller than 16 MB.");
    const bytes = await (file || (await fetch("kit/pip.png"))).arrayBuffer();
    const view = new DataView(bytes);
    if (
      bytes.byteLength < 24 ||
      view.getUint32(0) !== 0x89504e47 ||
      view.getUint32(4) !== 0x0d0a1a0a
    )
      throw Error("Choose a PNG file.");
    const width = view.getUint32(16),
      height = view.getUint32(20);
    if (
      !width ||
      !height ||
      Math.max(width, height) > 8192 ||
      width * height > 16000000
    )
      throw Error("Use a PNG up to 16 megapixels and 8192 px per side.");
    const image = await createImageBitmap(
      new Blob([bytes], { type: "image/png" }),
    );
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    if (session !== version) {
      image.close();
      return;
    }
    asset = {
      width,
      height,
      sha256: Array.from(new Uint8Array(hash), (n) =>
        n.toString(16).padStart(2, "0"),
      ).join(""),
    };
    art?.close();
    art = image;
    const scale = 1200 / Math.max(width, height);
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    start = cursor = null;
    bones = file ? [] : sample.split(";");
    nameBox.value = file ? "spine" : "tip";
    parentBox.value = "-";
    sync();
  } catch (e) {
    status(e.message + " Open the guide over HTTPS or localhost.");
  }
}
$("#restore").onclick = () => load();
$("#png").onchange = (e) => {
  const file = e.target.files[0];
  if (file) load(file);
  e.target.value = "";
};
$("#clear").onclick = () => {
  start = cursor = null;
  bones = [];
  nameBox.value = "spine";
  sync();
};
$("#undo").onclick = () => {
  if (start) start = null;
  else if (bones.length) nameBox.value = bones.pop().split(" ")[0];
  cursor = null;
  sync();
};
function place(x, y) {
  if (!art || bones.length === 8) return;
  if (!start) {
    start = [x, y];
    status("Pivot set. Choose the tip.");
    draw();
    return;
  }
  const n = nameBox.value.trim(),
    r = radius.valueAsNumber;
  if (
    !/^[a-z0-9-]{1,16}$/.test(n) ||
    n === "-" ||
    bones.some((b) => b.split(" ")[0] === n)
  )
    return status(
      "Use a unique name with lowercase letters, digits or hyphens. Then click the tip again.",
    );
  if (!(r >= 0.001 && r <= 2))
    return status(
      "Choose a radius from 0.001 and up to 2. Then click the tip again.",
    );
  const points = [...start, x, y].map((v) => Number(v.toFixed(4)));
  if (points[0] === points[2] && points[1] === points[3])
    return status("Move the tip farther from the pivot.");
  bones.push([n, ...points, +r.toFixed(4), parentBox.value].join(" "));
  start = cursor = null;
  nameBox.value = "bone-" + (bones.length + 1);
  sync();
  parentBox.value = n;
}
canvas.onclick = (e) => {
  const box = canvas.getBoundingClientRect();
  cursor = null;
  place((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
};
canvas.onkeydown = (e) => {
  if (
    !["Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
      e.key,
    )
  )
    return;
  e.preventDefault();
  cursor ??= [0.5, 0.5];
  if (e.key === "Enter") return place(...cursor);
  const i = ["ArrowUp", "ArrowDown"].includes(e.key) ? 1 : 0;
  const d = ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 1;
  cursor[i] = Math.min(
    1,
    Math.max(0, cursor[i] + d * (e.shiftKey ? 0.05 : 0.005)),
  );
  status(
    "Point " +
      cursor.map((v) => Math.round(v * 1000) / 10 + "%").join(", ") +
      ". Enter to set " +
      (start ? "tip" : "pivot") +
      ".",
  );
  draw();
};
$("#copy").onclick = async () => {
  if (!bones.length) return status("Add a bone first.");
  try {
    await navigator.clipboard.writeText(bones.join(";"));
    status("Copied the bone list.");
  } catch {
    status("Select and copy the bone list above.");
  }
};
$("#download").onclick = () => {
  if (!bones.length || start)
    return status("Finish the current bone before saving.");
  const spec = {
    background: "white",
    plugins: { puppet: { version: "0.1.0" } },
    assets: { pip: asset },
    layers: [
      {
        type: "ext:puppet/mesh",
        asset: "pip",
        drive: "none",
        colour: "asset",
        size: 0.9,
        x: 0.5,
        y: 0.5,
        cols: 24,
        rows: 33,
        bones: bones.join(";"),
        bind: {
          ["r" + (bones.length - 1)]: {
            from: "osc",
            wave: "sine",
            period: 4,
            out: [-4, 4],
          },
        },
      },
    ],
  };
  const a = document.createElement("a");
  a.download = "hello.json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(spec, null, 2)], { type: "application/json" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  status("Use hello.json and your original PNG in a copy of the starter kit.");
};
load();
