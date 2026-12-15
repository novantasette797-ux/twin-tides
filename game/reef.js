// Little ink shapes shared by the three dives. The drawing grid is 600 × 470.
const ink = "#231945",
  cream = "#fff5ce",
  pink = "#ff7196",
  gold = "#ffcb47",
  mint = "#55efbc";
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const path = (d, c = "none", w = 4) =>
  `<path d="${d}" fill="${c}" stroke-width="${w}"/>`;
const oval = (x, y, r, h, c, w = 4) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke-width="${w}"/>`;
const dot = (x, y, r, c, w = 0) => oval(x, y, r, r, c, w);
const group = (x, y, s, content, a = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${content}</g>`;
const rect = (x, y, w, h, c, r = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
function star(x, y, s, c = gold) {
  return group(
    x,
    y,
    s,
    path(
      "M-8 -10 Q0 -44 8 -10 Q45 -10 14 6 Q24 40 0 17 Q-27 40 -14 6 Q-45 -10 -8 -10Z",
      c,
    ) +
      dot(-6, 0, 2.5, ink) +
      dot(6, 0, 2.5, ink) +
      path("M-2 5 q2 3 4 0", "none", 2),
    14,
  );
}
function fish(x, y, s, c, striped = true) {
  return group(
    x,
    y,
    s,
    path("M-21 0 Q-53 -39 -41 -2 Q-54 38 -21 0Z", c) +
      path("M-28 0 Q-8 -39 31 -2 Q5 34 -28 0Z", c) +
      (striped
        ? path("M-9 -13 Q-2 0 -10 13 L0 15 Q8 0 1 -15Z", cream, 2)
        : "") +
      dot(15, -3, 4, ink) +
      path("M19 6 l6 -1", "none", 2),
    -8,
  );
}
function leaves(x, y, s, c) {
  return group(
    x,
    y,
    s,
    repeat(5, (i) =>
      group(
        0,
        0,
        1 - (i % 2) * 0.28,
        path("M0 0 Q-25 -22 -13 -58 T-5 -126 Q27 -100 13 -57 T0 0Z", c) +
          path("M0 -6 Q-7 -30 0 -57 T4 -94", "none", 2),
        i * 28 - 56,
      ),
    ),
  );
}
function coral(x, y, s, c) {
  const d =
    "M0 0 Q-12 -54 0 -92 M-4 -29 Q35 -22 29 -67 M-5 -51 Q-36 -46 -35 -83 M28 -44 Q51 -41 49 -60";
  return group(
    x,
    y,
    s,
    path(d, "none", 21) +
      `<g stroke="${c}">` +
      path(d, "none", 13) +
      "</g>" +
      dot(-35, -83, 3, cream) +
      dot(0, -92, 3, cream),
  );
}
function shell(x, y, s, c) {
  return group(
    x,
    y,
    s,
    path(
      "M-10 14 Q-37 -5 -22 -10 Q-18 -24 -9 -18 Q0 -32 9 -18 Q22 -24 22 -10 Q37 -5 10 14Z",
      c,
    ) +
      path("M-6 9 L-21 -10 M-2 9 L-9 -17 M2 9 L9 -17 M6 9 L21 -10", "none", 2) +
      oval(0, 14, 12, 4, c, 3),
    -14,
  );
}
function water(n, id) {
  const [a, b, far, sand] = [
    ["#55f1e1", "#1466b3", "#1c91b2", "#ffc985"],
    ["#ffb484", "#a54189", "#a34d85", "#ff9c71"],
    ["#716cff", "#211759", "#393587", "#ad80ee"],
  ][n];
  let out = `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="470" stroke="none" fill="url(#${id})"/>`;
  out += path(
    "M170 0 L-70 340 L82 309 L240 0 M275 0 L143 325 L185 301 L300 0 M520 0 L286 362 L430 310 L574 0",
    "#ffffff20",
    0,
  );
  out += repeat(12, (i) =>
    oval(i * 58, 5 + 8 * Math.sin(i * 7), 18 + (i % 4) * 6, 5, "#ffffff40", 0),
  );
  out += repeat(17, (i) =>
    group(
      i * 39,
      370,
      0.6 + 0.4 * Math.sin(i * 26 + n),
      path(
        "M-70 30V-120 Q-55 -220 -33 -139 L-22 -76 Q0 -279 17 -207 L24 -110 Q55 -165 61 -106 V30Z",
        far,
        0,
      ),
    ),
  );
  out += repeat(48, (i) =>
    dot(
      (37 + i * 113) % 600,
      20 + ((i * 73 + n * 39) % 310),
      1 + (i % 3),
      "#ffffff77",
    ),
  );
  out += repeat(6, (i) =>
    group(
      (i * 119 + 30 + n * 62) % 600,
      40 + i * 40,
      0.36,
      path("M0 0 L-18 -11 L-18 11Z M-5 0 Q12 -20 33 0 Q10 18 -5 0", far, 0),
    ),
  );
  out +=
    path("M-10 352 Q90 301 206 352 T620 332 V480 H-10Z", sand) +
    path("M0 377 Q123 331 258 383 T600 366 V470H0Z", "#fff6bd50", 0);
  out += repeat(60, (i) =>
    oval(
      (i * 83) % 600,
      367 + ((i * 47) % 105),
      2 + (i % 5),
      2,
      i % 2 ? "#60295945" : "#fffcc07a",
      0,
    ),
  );
  return out;
}
function bubbles(x, y, count) {
  return repeat(count, (i) =>
    group(
      x + Math.sin(i * 4) * 14,
      y - i * 25,
      1 - i * 0.12,
      `<g stroke="#e1ffff">` +
        dot(0, 0, 10, "#ffffff23", 2) +
        dot(-3, -4, 2.6, "white") +
        "</g>",
    ),
  );
}
function rocks(x, y, s) {
  return group(
    x,
    y,
    s,
    repeat(4, (i) =>
      group(
        i * 38,
        Math.cos(i * 5) * 13,
        0.7 + (i % 2) * 0.3,
        path(
          "M-33 12 Q-43 -33 -10 -29 Q16 -47 35 9 Q12 23 -33 12Z",
          "#575392",
        ) + oval(-9, -21, 10, 4, "#9487cb", 0),
      ),
    ),
  );
}
function bottle() {
  return group(
    125,
    261,
    0.88,
    rect(-9, -53, 18, 24, "#c47c46") +
      path(
        "M-12 -37 H12 V-17 Q27 -12 27 5 V45 Q27 54 16 54 H-16 Q-27 54 -27 45 V5 Q-27 -12 -12 -17Z",
        "#51d5c9",
      ) +
      rect(-16, -40, 32, 10, mint) +
      group(
        0,
        23,
        1,
        rect(-13, -23, 26, 46, cream) +
          path("M-7 -12 h13 M-7 -5 h10 M-7 3 h14", "none", 2),
        16,
      ) +
      oval(-20, 12, 2, 10, "white", 0),
    23,
  );
}
function littleBell(x, y, s, c) {
  return group(
    x,
    y,
    s,
    repeat(3, (i) =>
      path("M" + (i * 13 - 13) + " 0 q-8 10 0 19 t0 18", "none", 5),
    ) +
      path(
        "M-29 0 C-22 -52 23 -52 29 0 Q23 14 11 6 Q0 14 -11 6 Q-23 14 -29 0Z",
        c,
      ) +
      dot(-9, -7, 3, ink) +
      dot(9, -7, 3, ink) +
      oval(-9, -24, 6, 3, cream, 0),
    12,
  );
}
