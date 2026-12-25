// Each study describes an illustration, an acting choice and a practical Pen route.
// The year is a starting point for direction. Only four of these are era keys.
const studies = [
  [
    1920,
    "Ink and paper",
    "hose",
    "Leave the face white. Give the clock two pin eyes and fine wire limbs. Break the contour at the brightest edge.",
    "Let the dial tip forward twice. Hold the second dip as the train disappears.",
    "Ink one crooked post on paper and leave a broad white gap around the face.",
  ],
  [
    1930,
    "Rubber hose",
    "hose",
    "Build from circles, pie-cut pupils and a heavy black case. Use even strokes for bending arms.",
    "Compress the case before a hop. Let the arms trail and settle on the next beat.",
    "Group the station into three grey values. Keep the pale gloves off the bright sky.",
  ],
  [
    1940,
    "Weight and follow-through",
    "hose",
    "Give the bell housing volume with overlapping ellipses. Keep the dial round even where the case turns away.",
    "Hold the feet, bank the body and let the upper bell overshoot. Draw the side of the case for the turn.",
    "Try a painted dawn sky with a pale halo around the darker contour.",
  ],
  [
    1950,
    "Mid-century graphics",
    "midcentury",
    "Lean a trapezoid off its centre. Try dot eyes, a long pointer and a colour block offset from thin ink.",
    "Snap from upright to one tilted pose. Hold until a distant whistle changes the mood.",
    "Reduce the platform to a tilted window, a sun disc and a single diagonal.",
  ],
  [
    1960,
    "Held poses",
    "midcentury",
    "Split the face into a fixed case, a brow strip and replaceable mouths. Keep the outside contour simple.",
    "Hold the body for a beat. Switch the mouth twice and push the brows high on the second change.",
    "Repeat two platform pillars on a scrolling strip. Break the repeat with one station sign.",
  ],
  [
    1970,
    "Painted atmosphere",
    "midcentury",
    "Round the corners of a tall case. Pick a dusty ochre, a dark brown and a cream highlight.",
    "Ease into a slow lean. Hold a little too long, then let the minute hand tick once.",
    "Layer soft hill shapes behind a warm platform. Reserve your sharpest line for the eyes.",
  ],
  [
    1980,
    "Action staging",
    "saturday",
    "Cut the case into strong bevels. Group the shadow into one bold wedge and angle the brows against it.",
    "Anticipate with a small recoil, jump to a diagonal pose, then hold the silhouette.",
    "Use receding platform edges to point at the face. Leave a calm patch behind the moving arm.",
  ],
  [
    1990,
    "Saturday morning",
    "saturday",
    "Draw a giant dial on little feet. Push the outline, open the mouth wide and vary the size of the eyes.",
    "Pop into the reaction in two drawings. Add one stretched pose only if it improves the read.",
    "Place a graphic burst behind the face. Cut back to a plain field while the pose holds.",
  ],
  [
    2000,
    "Vector cutouts",
    "modern",
    "Separate a clean geometric face, pointer and joint caps. Hide the seams under the case.",
    "Rotate the pointer around a fixed pivot. Swap to a second eye shape when it stops.",
    "Build a repeating row of windows. Let one large foreground pillar cross on the cut.",
  ],
  [
    2010,
    "Modern flat",
    "modern",
    "Merge the case and body into a soft shape. Space tiny eyes wide apart and keep just one accent.",
    "Try one gentle bob and a blink. Let a small change in the mouth finish the thought.",
    "Use two pastel shapes and a grounding shadow. Keep the negative space around the bell.",
  ],
  [
    2020,
    "Mixed media",
    "modern",
    "Set a flat face over an irregular paper cutout. Put texture on a separate layer to preserve the eye shapes.",
    "Hold the cutout while the eyes glance. Shift the paper shadow slightly when the body recoils.",
    "Combine paper scenery with a sharply drawn clock. Compare the textures at thumbnail size.",
  ],
];

const builtIn = new Set([1930, 1950, 1990, 2010]);
const palettes = [
  ["#f7f0df", "#201f19", "#fffaf0", "#201f19"],
  ["#e5d9bf", "#1e1b19", "#fff7df", "#867c70"],
  ["#9acac1", "#552f35", "#fff3c8", "#e3653a"],
  ["#f4e6cb", "#213f40", "#ffce61", "#db6645"],
  ["#e2cdab", "#433138", "#f7df9f", "#db502e"],
  ["#abc0a2", "#543632", "#f4d791", "#c37836"],
  ["#283259", "#201e40", "#bde1e4", "#df4841"],
  ["#4ad4cc", "#231839", "#ffde42", "#f54275"],
  ["#a0d5ce", "#1a3453", "#f4edbd", "#457bb4"],
  ["#ffdfd2", "#31464a", "#fcf2bc", "#f28f86"],
  ["#e3d6f5", "#302750", "#fcac66", "#4c3983"],
];

// Station clock studies. Keep the landmarks stable so the silhouettes can be compared.
const cases = [
  "M126 190a94 100 0 1 0 188 0a94 100 0 1 0-188 0",
  "M107 190a113 114 0 1 0 226 0a113 114 0 1 0-226 0",
  "M105 180C105 40 330 48 338 167Q358 298 220 304Q92 310 105 180Z",
  "M84 82L345 109L292 293L128 312Z",
  "M102 129Q102 92 140 88L304 93Q334 93 334 128L325 281L106 281Z",
  "M119 283V154C119 37 321 37 321 154V283Q220 306 119 283Z",
  "M84 119L149 66H299L358 127L326 275L282 303H139L101 257Z",
  "M87 84L134 99Q272 36 349 111L330 149Q365 268 295 288L311 321L230 291Q76 324 87 84Z",
  "M105 132Q105 85 151 85H289Q335 85 335 132V245Q335 292 289 292H151Q105 292 105 245Z",
  "M100 196Q96 71 216 79Q340 68 337 205Q344 304 220 298Q91 305 100 196Z",
  "M106 97L196 73L278 81L330 121L346 209L325 277L263 309L157 287L93 236Z",
];
function clock(i) {
  const [paper, ink, face, accent] = palettes[i];
  const line = [3, 8, 5, 2, 4, 5, 6, 10, 5, 4, 3][i];
  const flat = i >= 9,
    dots = flat || [0, 3, 4, 5].includes(i);
  const tilt = [-9, -5, 7, 0, 4, -4, -10, 8, 0, 3, -6][i];
  const eye = (x, far) => {
    const r = dots ? (flat ? 7 : 6) : far && i === 7 ? 27 : 20;
    return `<g transform="translate(${x} 184)">
      <ellipse rx="${r}" ry="${dots ? r + 2 : r * 1.34}" fill="${ink}"/>
      ${
        i === 1
          ? '<path d="M-21-12L0-4L-21 0Z" fill="' + face + '"/>'
          : dots
            ? ""
            : '<circle cx="-6" cy="-9" r="6" fill="white"/>'
      }
    </g>`;
  };
  const rays = Array.from(
    { length: 12 },
    (_, k) => `<path transform="rotate(${30 * k} 220 190)" d="M220 110v9"/>`,
  ).join("");
  const scene = [
    '<path d="M17 355L402 328M47 358L33 87L87 82"/>',
    '<path d="M0 287Q40 212 91 285T220 282T340 275T440 270V400H0Z" fill="#b4a896" stroke="none"/>',
    '<circle cx="319" cy="151" r="100" fill="#ffdf97" stroke="none"/>',
    '<circle cx="332" cy="123" r="65" fill="#6faaaa" stroke="none"/><path d="M21 367L428 307M53 221L29 115L103 87L125 195Z"/>',
    '<path d="M0 109H440M0 296H440M37 106V296M401 106V296" stroke-width="12" stroke="#b7976b"/>',
    '<path d="M0 248Q124 76 298 253L440 161V400H0Z" fill="#728c71" stroke="none"/><path d="M0 280Q280 213 440 306V400H0Z" fill="#e0ab73" stroke="none"/>',
    '<path d="M0 376L220 165L440 376M0 270H440M0 300H440M0 340H440M60 400L220 165L380 400" stroke="#718ac7"/>',
    '<path d="M0 46L135 111L116 0L198 73L313 0L296 103L439 22L365 167L440 205L345 226L407 355L281 290L233 397L134 284L3 350L93 212L0 188L96 158Z" fill="#fff4a0" stroke="none"/>',
    '<path d="M0 126H440V241H0Z" fill="#6fb5ae" stroke="none"/><path d="M45 126V241M382 126V241" stroke="#a0d5ce" stroke-width="13"/>',
    '<circle cx="313" cy="151" r="86" fill="#ffd0bd" stroke="none"/>',
    '<path d="M0 150L141 63L255 74L396 16L440 64V300L307 364L139 311L0 375Z" fill="#afaccf" stroke="none"/>',
  ][i];
  const body = cases[i],
    gap = flat ? 60 : 37;
  function hand(x, y, side) {
    if (i !== 1) return `<circle cx="${x}" cy="${y}" r="13"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${side * 13}) scale(${side} 1)" stroke-width="5">
      <path d="M-12 14 Q-28 2 -25-9 Q-22-16 -15-11 L-16-27 Q-15-36-6-32 L-3-40 Q3-46 9-37 L10-31 Q22-37 23-25 L22-8 Q25 5 12 14Z"/>
      <path d="M-15 14H15V23H-15Z" />
      <path d="M-6-29L-5-17M10-29V-17" stroke-width="3"/>
    </g>`;
  }
  return `<svg role="img" aria-label="${studies[i][0]}s clock study, ${studies[i][1]}" viewBox="0 0 440 400" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="${ink}" stroke-width="2">${scene}</g>
    <ellipse cx="218" cy="346" rx="126" ry="12" fill="${ink}" opacity=".17"/>
    <g stroke="${ink}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round" fill="${face}">
      <path d="M180 270L168 335M257 275L271 334" stroke-width="${flat ? 10 : line + 3}"/>
      <path d="M169 326Q126 304 119 342H174ZM269 325Q310 307 320 342H264Z" fill="${i === 3 ? accent : ink}"/>
      <g transform="rotate(${tilt} 220 194)">
        <path d="${i === 3 || i === 6 ? "M133 214L73 253L39 179M305 228L369 178L403 72" : "M132 211Q50 304 40 193M311 222Q389 236 390 123"}" fill="none" stroke-width="${i === 1 ? 14 : line + 2}"/>
        ${hand(40, i === 3 || i === 6 ? 179 : 193, -1)}
        ${hand(i === 3 || i === 6 ? 403 : 390, i === 3 || i === 6 ? 72 : 123, 1)}
        <path d="M220 90V52M189 52Q220 24 251 52Z" fill="${accent}"/>
        ${[2, 3, 10].includes(i) ? `<path d="${body}" transform="translate(15 10)" fill="${i === 3 ? "#df7651" : ink}" stroke="none"/>` : ""}
        <path d="${body}" fill="${i === 10 ? '<path d="M116 127l21-5m-6 13 21-6m131-17 14 6m-31 151 32-10m-164-11 17 7m-21-17 23 8m122-135 13 5" stroke="#d97a5a" stroke-width="4"/>' : ""}
        ${i === 4 ? '<path d="M145 159L198 147M242 147L295 159" stroke-width="9"/>' : ""}
        ${[1, 2, 6, 7, 8].includes(i) ? accent : face}"/>
        ${i === 10 ? '<path d="M116 127l21-5m-6 13 21-6m131-17 14 6m-31 151 32-10m-164-11 17 7m-21-17 23 8m122-135 13 5" stroke="#d97a5a" stroke-width="4"/>' : ""}
        ${i === 4 ? '<path d="M145 159L198 147M242 147L295 159" stroke-width="9"/>' : ""}
        ${[1, 2, 6, 7, 8].includes(i) ? `<ellipse cx="220" cy="190" rx="94" ry="96" fill="${face}"/>` : ""}
        ${i === 6 ? '<path stroke="none" fill="#3f6294" d="M289 124Q361 213 265 274L313 218Z"/>' : ""}
        ${!flat && i !== 3 ? `<g stroke-width="${line * 0.65}">${rays}</g>` : ""}
        <path d="M186 136L220 159L247 118" stroke-width="${line + 2}" fill="none"/>
        <circle cx="220" cy="159" r="5" fill="${accent}"/>
        <g stroke="none">${eye(220 - gap, false)}${eye(220 + gap, true)}</g>
        ${flat ? '<path d="M141 207h22m114 0h22" stroke="#e78276" stroke-width="10"/>' : ""}
        <ellipse cx="220" cy="237" rx="${i === 7 ? 40 : i === 3 ? 6 : 12}" ry="${i === 7 ? 32 : 15}" fill="${ink}"/>
        ${i === 7 ? '<path d="M192 249Q223 227 248 249Q218 277 192 249Z" fill="#ed7574" stroke="none"/>' : ""}
      </g>
    </g></svg>`;
}

const byId = (id) => document.getElementById(id);
function selectStudy(i) {
  const [year, name, era, drawing, motion, set] = studies[i];
  const preset = builtIn.has(year);
  byId("art").style.backgroundColor = palettes[i][0];
  byId("art").innerHTML = clock(i);
  byId("kind").textContent = year + "s  /  " + (preset ? "Built-in Pen era" : "Custom study");
  for (const [id, text] of Object.entries({ look: name, drawing, motion, set })) {
    byId(id).textContent = text;
  }
  byId("route").textContent = preset
    ? "Pen recipe · " + era
    : "Draw this look yourself. For a simpler Pen version, start with " + era + ".";
  Array.from(byId("decades").children).forEach((b, j) =>
    b.setAttribute("aria-pressed", String(i === j)),
  );
}
studies.forEach(([year], i) => {
  const button = document.createElement("button");
  button.textContent = year + "s";
  button.addEventListener("click", () => selectStudy(i));
  byId("decades").append(button);
});
selectStudy(1);

const toggles = document.querySelectorAll("fieldset input");
function updateScene() {
  const visible = [];
  for (const input of toggles) {
    const image = byId(input.getAttribute("aria-controls"));
    image.hidden = !input.checked;
    if (input.checked) visible.push(image.id);
  }
  document
    .querySelector(".stack")
    .setAttribute("aria-label", "Station layers visible — " + (visible.join(", ") || "none"));
}
toggles.forEach((input) => input.addEventListener("change", updateScene));
updateScene();
