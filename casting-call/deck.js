"use strict";
const by = (id) => document.getElementById(id);
const era = by("era"),
  kind = by("kind"),
  box = by("box"),
  mode = by("mode"),
  txt = by("copytext");
let deck, pool, active;

function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

// Each WebP holds four stills. Key by the stable brief ID so filtering,
// sorting or reordering the data never changes the art for a lead.
const portraits = {
  "01": [
    1,
    "nw",
    "Flit opens her star-marked wings in a film projector’s beam.",
  ],
  "02": [
    1,
    "ne",
    "Alba holds a loop of film while turning the projector crank.",
  ],
  "03": [
    1,
    "sw",
    "Wally kicks up one shiny shoe as a coin falls past his tusks.",
  ],
  "04": [1, "se", "Miss Clink flicks a coin above her metal fare box."],
  "05": [
    2,
    "nw",
    "Parcel Bea marches across the runway with mail in her bill and on her back.",
  ],
  "06": [
    2,
    "ne",
    "Nell presses an airmail letter to her cheek as her scarf flies behind her.",
  ],
  "07": [
    2,
    "sw",
    "Dot holds toast in her long beak at a teal and coral diner.",
  ],
  "08": [2, "se", "Two slices fly out of Kit’s slots as he raises his lever."],
  "09": [3, "nw", "Dew looks up at the little cloud resting on his head."],
  10: [
    3,
    "ne",
    "Iris smiles sideways and points to a cloud on the studio map.",
  ],
  11: [
    3,
    "sw",
    "Velvet Wheels glides on one roller skate under a mirror ball.",
  ],
  12: [
    3,
    "se",
    "Zip spreads his gliding membrane as he dives for a red arcade button.",
  ],
  13: [
    4,
    "nw",
    "Captain Pivot leans to one side with a confident grin in a neon arcade.",
  ],
  14: [4, "ne", "Riff grins through a tangle of black videotape."],
  15: [4, "sw", "June’s jaw drops at a tangled cassette on the counter."],
  16: [
    4,
    "se",
    "Scoot reaches out of a turquoise spiral shell to tap a flip phone.",
  ],
  17: [
    5,
    "nw",
    "Flick bounces above a beach towel with smiling eyes on her screen.",
  ],
  18: [
    5,
    "ne",
    "Miso clutches a grey pebble with both paws at a mint café counter.",
  ],
  19: [
    5,
    "sw",
    "Purl raises one orange foot as the robot rolls away beneath her.",
  ],
  20: [
    5,
    "se",
    "Sol leans around a bicycle to photograph a parcel on the steps.",
  ],
};

const viewer = by("viewer");
let current;

function portrait(c, lazy = false) {
  const [sheet, corner, description] = portraits[c.id];
  const frame = element("span", null, "portrait");
  const image = element("img", null, corner);
  image.alt = description;
  image.decoding = "async";
  if (lazy) image.loading = "lazy";
  image.addEventListener("error", () => {
    frame.classList.add("unavailable");
    frame.textContent = description;
  });
  image.src = "art/cast-" + sheet + ".webp";
  frame.append(image);
  return frame;
}

function view(c) {
  current = c;
  const items = pool.filter((item) => portraits[item.id]);
  by("art-name").textContent = c.name + " · " + c.decade;
  by("art-stage").replaceChildren(portrait(c));
  by("art-count").textContent = items.indexOf(c) + 1 + " / " + items.length;
  by("art-next").disabled = by("art-prev").disabled = items.length < 2;
  if (!viewer.open) viewer.showModal();
}

function step(delta) {
  const items = pool.filter((c) => portraits[c.id]);
  view(items[(items.indexOf(current) + delta + items.length) % items.length]);
}

by("art-prev").onclick = () => step(-1);
by("art-next").onclick = () => step(1);
by("art-close").onclick = () => viewer.close();
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});

function card(c) {
  const article = element("article", null, c.kind);
  const header = element("div", null, "head");
  const labels = element("div", null, "line");
  labels.append(
    element("b", c.id + " / " + c.decade + " · " + c.kind),
    element("small", c.pen_recipe ? "Pen · " + c.pen_recipe : "Custom study"),
  );
  header.append(labels, element("h2", c.name), element("div", c.role, "role"));
  const body = element("div");
  body.append(element("p", c.motivation));
  for (const [heading, text] of [
    ["Silhouette", c.design],
    ["Four seconds · silent", c.action],
    ["Watch for", c.check],
  ]) {
    body.append(element("b", heading), element("p", text));
  }
  const details = element("details");
  details.append(
    element("summary", c.title + " · cast and set"),
    element("p", Object.values(c.cast).join(" · ")),
    element("p", c.direction),
    element("p", c.background + " " + c.foreground),
  );
  body.append(details);
  const button = element("button", "Make a prompt for " + c.name);
  button.addEventListener("click", () => openCard(c, "new"));
  if (portraits[c.id]) {
    const preview = element("button", null, "preview");
    preview.setAttribute("aria-label", "Enlarge illustration of " + c.name);
    const badge = element("span", "Enlarge ↗", "zoom");
    preview.append(portrait(c, true), badge);
    preview.onclick = () => view(c);
    article.append(preview);
  }
  article.append(header, body, button);
  return article;
}

function show() {
  pool = deck.examples.filter(
    (c) =>
      (!era.value || era.value === c.decade) &&
      (!kind.value || kind.value === c.kind),
  );
  by("draw").disabled = by("blind").disabled = !pool.length;
  by("total").textContent = pool.length + " / " + deck.examples.length;
  by("empty").style.display = pool.length ? "none" : "block";
  by("grid").replaceChildren(...pool.map(card));
}

function promptText() {
  const c = active,
    m = mode.value;
  const recast = Object.hasOwn(c.cast, m);
  const lead = recast ? m : c.kind;
  const others = Object.keys(c.cast)
    .filter((k) => k !== lead)
    .map((k) => c.cast[k]);
  by("name").textContent =
    m === "new" ? c.name : "Brief " + c.id + " · " + c.decade;
  by("sample").replaceChildren();
  if (m === "new" && portraits[c.id]) by("sample").append(portrait(c));
  box.classList.toggle("blind", m === "blind");
  by("status").textContent = "";
  const lines = [
    m === "new"
      ? deck.instruction
      : "Invent an original cartoon character for a four-second silent scene. Give a name, motive, distinct silhouette, three key poses, a movement check and a staging plan. Explain which parts move separately and which need an extra drawing. Keep the gesture readable. Write a concept only.",
    "",
    c.decade + " · " + c.title,
    c.direction,
    c.pen_recipe
      ? "Pen recipe — " + c.pen_recipe + "."
      : "Use custom art direction. Leave the Pen era unset.",
    "Lead — " +
      c.cast[lead] +
      ". Other elements — " +
      others.join(" and ") +
      ".",
    c.background + " " + c.foreground,
  ];
  if (m === "new")
    lines.push(
      "",
      "Example to move beyond",
      c.name +
        ". " +
        c.motivation +
        " " +
        c.design +
        " " +
        c.action +
        " " +
        c.check,
    );
  if (recast)
    lines.push(
      "Make the " +
        lead +
        " drive the action. Give the scene a fresh ending that depends on the lead’s physical construction.",
    );
  txt.value = lines.join("\n");
}

function openCard(c, choice) {
  active = c;
  mode.value = choice;
  promptText();
  box.showModal();
}

function draw(choice) {
  const options = pool.length > 1 ? pool.filter((c) => c !== active) : pool;
  openCard(options[Math.floor(Math.random() * options.length)], choice);
}

async function copy() {
  txt.focus();
  txt.select();
  try {
    await navigator.clipboard.writeText(txt.value);
    by("status").textContent = "Copied";
  } catch {
    by("status").textContent = "Text selected. Use your copy shortcut.";
  }
}

async function loadDeck() {
  const response = await fetch("briefs.json");
  if (!response.ok) throw Error("Cannot load briefs");
  deck = await response.json();
  for (const year of new Set(deck.examples.map((c) => c.decade)))
    era.add(new Option(year, year));
  era.onchange = kind.onchange = show;
  by("reset").onclick = () => {
    era.value = kind.value = "";
    show();
  };
  by("draw").onclick = () => draw("new");
  by("blind").onclick = () => draw("blind");
  by("close").onclick = () => box.close();
  mode.onchange = promptText;
  by("copy").onclick = copy;
  show();
  era.disabled = kind.disabled = by("reset").disabled = false;
}
loadDeck().catch(() => {
  by("grid").textContent =
    "The cards could not load. Reload the page or download the briefs above.";
});
