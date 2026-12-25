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
