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

const studyDownload = [
  "motion-studies.zip",
  "Download Ember, Clover and Lumi ↓",
];
const studies = {
  juno: {
    bones: 7,
    title: "A wave in two beats",
    observation:
      "Juno spots a crewmate. Her forearm leads and her wrist follows 65 milliseconds later. Watch the hand as it changes direction.",
    experiment:
      "Give Pip the same delay, then set it to zero. Which greeting feels more relaxed?",
    exercise: ["#timing", "Try Juno’s timing with Pip →"],
    alt: "Juno, a satellite mechanic, waves in greeting.",
  },
  pip: {
    bones: 6,
    title: "One robot, two rhythms",
    observation:
      "Pip greets a friend across the station. The yellow glove waves four times while the head completes one slow tilt and return.",
    experiment:
      "In hello.json, change the hand’s r4 period from 1 to 2. Does Pip seem more patient now?",
    exercise: ["pip-starter.zip", "Download Pip’s starter kit ↓"],
    alt: "Pip, a teal courier robot, tilts its head and waves.",
  },
  ember: {
    bones: 5,
    title: "A tail with follow-through",
    observation:
      "Ember hears a twig snap. The fox’s paws stay planted while the tip of the tail follows its base by 150 milliseconds.",
    experiment:
      "In render.mjs, change wave(t - 0.15) to wave(t). Watch how the tail turns at each end of its swing.",
    exercise: studyDownload,
    alt: "Ember, a seated red fox, swishes a white-tipped tail.",
  },
  clover: {
    bones: 4,
    title: "A bow from the stem",
    observation:
      "Clover leans toward the morning sun. The flower rides along with the stem, then adds a tilt of its own. The pot anchors the pose.",
    experiment:
      "Set r2’s output to [0, 0] in clover.json. How much of the bow comes from the stem alone?",
    exercise: studyDownload,
    alt: "Clover, a smiling yellow flower, leans from side to side in a pot.",
  },
  lumi: {
    bones: 2,
    title: "A pulse and a drift",
    observation:
      "Lumi floats on a current. The bell pulses twice during one slow rise and fall. A sway across the lower mesh lets five ribbons trail behind.",
    experiment:
      "Set swayAmount to 0 in lumi.json. Watch the ribbons to see which part of the movement gives the water its feel.",
    exercise: studyDownload,
    alt: "Lumi, a lilac jellyfish, pulses as five ribbons sway.",
  },
};
const film = $("#performance");
const portraits = document.querySelectorAll(".portraits button");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const credit = $("#credit");
const exercise = $("#exercise");
let inView = false;
let pausedByUser = false;
function playFilm() {
  if (inView && !pausedByUser && !reducedMotion.matches) {
    film.play().catch(() => {});
  }
}
film.onpause = () => {
  if (inView && film.paused && film.readyState) pausedByUser = true;
};
film.onplay = () => (pausedByUser = false);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  if (inView) playFilm();
  else film.pause();
}).observe(film);
portraits.forEach((button) => {
  button.onclick = () => {
    const id = button.dataset.id;
    const study = studies[id];
    portraits.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    film.poster = "gallery/" + id + ".webp";
    film.src = id === "pip" ? "hello.mp4" : "gallery/" + id + ".mp4";
    film.setAttribute("aria-label", study.alt);
    $("#cast-name").textContent = button.textContent.trim();
    $("#cast-count").textContent = study.bones + " bones";
    $("#gesture").textContent = study.title;
    $("#observation").textContent = study.observation;
    $("#experiment").textContent = study.experiment;
    exercise.href = study.exercise[0];
    exercise.textContent = study.exercise[1];
    exercise.toggleAttribute("download", id !== "juno");
    credit.hidden = id !== "juno";
    playFilm();
  };
});
function revealTiming() {
  if (location.hash === "#timing") $("#timing").open = true;
}
window.addEventListener("hashchange", revealTiming);
revealTiming();

// Keep the review local. The only user input in the prompt is checkbox state.
function setupContributionPrompt() {
  const checks = Array.from(document.querySelectorAll("#share .checks input"));
  const preview = $("#prompt-text");
  const status = $("#prompt-status");
  function refresh() {
    const items = checks.map((check) => {
      const label = check.closest("label").textContent.trim().replace(/\s+/g, " ");
      return `- [${check.checked ? "x" : " "}] ${label}`;
    });
    preview.value = `Help me prepare an original character and one movement for the AnimSpec Character Field Guide. Keep my style and explain your suggestions in plain language.

My idea
[Ask me about my character and gesture if I have not described them yet.]

My checklist
${items.join("\n")}

An [x] is my own report. A blank means unknown. Distinguish what you inspected from what I reported. Never invent test results, credits, ownership or license terms.

1. If my idea is missing, ask one short question and wait. A sentence is enough for a first proposal. Do not require files at this stage.
2. Draft a short Markdown proposal in my voice. Use the title “Character proposal — [name]”. Cover who the character is, what just happened, what leads or stays still, what follows later, and one experiment another artist could try. Leave placeholders for a preview, credit and permissions when unknown.
3. If I have a working study, review each checklist item. Flag any gaps and suggest one specific fix per gap. Check the PNG and its digest, the AnimSpec JSON, the frame generator or signal, a preview, setup details and CHARACTER.md. Use my actual frame rate and loop length. Explain how to test reproducibility if you cannot run it.
4. Ask about rights for the art and code separately, including display, changes and redistribution. Respect preview-only work. Leave out private files, personal details and secrets. Do not post or upload anything.

Guide: https://github.com/Animspec/character-guide/blob/main/CONTRIBUTING.md`;
    status.textContent = "";
  }
  checks.forEach((check) => check.addEventListener("change", refresh));
  refresh();
  $("#copy-prompt").onclick = async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      status.textContent = "Prompt copied. Paste it into your AI chat.";
    } catch {
      $("#review-prompt").open = true;
      preview.focus();
      preview.select();
      status.textContent = "Prompt selected. Use Copy on your device or save it as text.";
    }
  };
  $("#save-prompt").onclick = () => {
    const link = document.createElement("a");
    link.download = "animspec-contribution.txt";
    link.href = URL.createObjectURL(new Blob([preview.value], {type:"text/plain;charset=utf-8"}));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  };
}
setupContributionPrompt();
