const dives = ["Captain’s Cove", "Sunset Salvage", "Midnight Bloom"];
function face(wink) {
  return (
    [-1, 1]
      .map((i) =>
        group(
          i * 42,
          0,
          1,
          (wink && i > 0
            ? path("M-11 2 Q0 -11 11 2", "none", 6)
            : oval(0, 0, 11, 15, ink) +
              dot(-3, -6, 5, "white") +
              dot(4, 4, 2, cream)) + oval(10 * i, 21, 14, 6, "#ea427e", 0),
        ),
      )
      .join("") + path("M-13 7 Q0 25 13 7")
  );
}
function captain(change) {
  let arms = repeat(6, (i) =>
    group(
      0,
      28,
      1,
      path(
        "M-17 17 Q-18 134 36 115 Q65 106 44 85 Q33 76 26 90 Q6 103 23 14",
        "#ff7794",
      ) +
        dot(13, 98, 5, cream) +
        dot(4, 86, 4, cream),
      i * 37 - 95,
    ),
  );
  return group(
    300,
    204,
    1,
    arms +
      path(
        "M-89 32 C-134 -131 120 -139 91 28 Q80 89 0 79 Q-75 78 -89 32Z",
        "#ed5081",
      ) +
      oval(0, -10, 92, 79, "#ff8898", 0) +
      oval(-59, -49, 18, 8, "#ffcec0", 0) +
      face(change(0)) +
      group(
        5,
        -78,
        1,
        path("M-49 0 Q-94 -42 -40 -45 Q-2 -78 45 -47 Q99 -43 49 0Z", cream) +
          path("M-39 -32 l7 18 M31 -32 l-7 18", "none", 3) +
          rect(-52, -14, 104, 24, "#49448f") +
          (change(1) ? dot(0, -3, 10, gold, 3) : star(0, -5, 0.64)),
        12,
      ) +
      group(
        -2,
        73,
        1,
        path(
          "M0 0 Q-51 -32 -35 18 L0 6 Q48 38 39 -15Z",
          change(2) ? mint : gold,
        ) + dot(0, 2, 10, gold, 3),
      ),
  );
}
function salvage(change) {
  let out = group(
    320,
    328,
    1,
    rect(-121, -62, 242, 122, "#aa4d3d") +
      repeat(3, (i) => rect(-116, -54 + i * 37, 232, 33, "#cf6746")) +
      [-1, 1]
        .map(
          (i) =>
            rect(i * 96 - 11, -60, 22, 120, gold) +
            repeat(4, (j) => dot(i * 96, -45 + j * 30, 4, ink)),
        )
        .join("") +
      rect(-28, -42, 56, 52, gold) +
      dot(0, -23, 8, ink) +
      path("M0 -19 v15", "none", 8) +
      repeat(17, (i) =>
        dot(i * 13 - 104, -62 - 12 * Math.sin(i * 5), 13, gold, 3),
      ),
  );
  return (
    out +
    group(
      318,
      185,
      1,
      [-1, 1]
        .map(
          (i) =>
            `<g transform="scale(${i} 1)">` +
            repeat(3, (j) =>
              path(
                `M65 ${j * 11} q${48 - j * 6} -4 ${55 - j * 9} 41 q-27 -19 -61 -13Z`,
                "#ff6146",
              ),
            ) +
            path("M67 13 Q124 22 133 -39", "none", 19) +
            '<g stroke="#ff8243">' +
            path("M67 13 Q124 22 133 -39", "none", 11) +
            "</g>" +
            path(
              "M129 -23 Q67 -51 114 -98 L129 -58 L158 -93 Q192 -40 129 -23Z",
              "#ff674e",
            ) +
            oval(108, -64, 5, 11, "#ffbf81", 0) +
            "</g>",
        )
        .join("") +
        oval(0, 0, 97, 68, "#ff764b") +
        oval(0, 36, 61, 28, "#ffa469", 0) +
        face(false) +
        group(
          -2,
          -65,
          1,
          path("M-33 5 L-45 -32 L-14 -15 L0 -49 L17 -15 L43 -34 L31 5Z", gold) +
            rect(-35, -6, 70, 14, gold) +
            dot(0, -13, 8, change(0) ? pink : mint, 3),
          -10,
        ) +
        repeat(change(1) ? 2 : 3, (i) =>
          dot(45 + i * 12, -34 + (i % 2) * 7, 4, cream),
        ) +
        group(
          -115,
          -31,
          1,
          change(2) ? star(0, 0, 0.8) : dot(0, 0, 14, cream, 3),
        ),
    )
  );
}
function bloom(change) {
  return group(
    300,
    186,
    1,
    repeat(7, (i) => {
      let d = `M${i * 25 - 75} 10 q-22 37 0 72 t${i % 2 ? -5 : 12} ${60 + (i % 3) * 13}`;
      return (
        path(d, "none", 18) +
        `<g stroke="${i === 5 && change(0) ? gold : i % 2 ? pink : mint}">` +
        path(d, "none", 10) +
        "</g>"
      );
    }) +
      path(
        "M-115 8 C-83 -156 87 -151 115 8 Q128 57 72 42 Q53 66 26 45 Q-2 65 -25 45 Q-55 66 -76 42 Q-130 55 -115 8Z",
        "#e88dec",
      ) +
      path("M-103 0 C-65 -133 70 -125 103 0 Q44 36 -103 0", "#ffa4e2", 0) +
      face(false) +
      repeat(5, (i) =>
        dot(
          i * 28 - 56,
          -47 - 17 * Math.sin(i * 0.78),
          i === 2 && change(1) ? 4 : 9,
          cream,
        ),
      ) +
      group(
        49,
        -86,
        0.9,
        repeat(change(2) ? 4 : 5, (i) =>
          group(0, 0, 1, oval(0, -16, 10, 14, mint, 3), 72 * i),
        ) + dot(0, 0, 10, gold, 3),
      ),
  );
}
function paint(n, side, active) {
  const targets = [];
  function difference(x, y, r, a, b = "") {
    const index = targets.push({ x, y, r }) - 1;
    return side && active.includes(index) ? b : a;
  }
  let art = water(n, "sea" + side);
  const coords = [
    [
      [342, 204, 20],
      [306, 121, 19],
      [298, 279, 36],
    ],
    [
      [316, 107, 16],
      [375, 154, 19],
      [203, 154, 19],
    ],
    [
      [354, 286, 24],
      [300, 122, 16],
      [349, 100, 28],
    ],
  ][n];
  art += [captain, salvage, bloom][n]((i) => {
    targets[i] = { x: coords[i][0], y: coords[i][1], r: coords[i][2] };
    return side && active.includes(i);
  });
  const green = [mint, "#8ee274", "#43d3f8"][n];
  if (n === 1)
    art +=
      bottle() +
      repeat(5, (i) => oval(238 + i * 22, 414 + (i % 2) * 10, 16, 7, gold, 3));
  if (n === 2)
    art +=
      littleBell(129, 193, 0.94, mint) +
      littleBell(474, 285, 0.82, gold) +
      littleBell(93, 230, 0.54, pink) +
      coral(196, 494, 0.84, pink) +
      coral(385, 499, 0.94, mint);
  art +=
    leaves(14, 372, 1.32, green) +
    leaves(589, 366, 1.47, green) +
    coral(76, 362, 0.94, n === 1 ? mint : pink) +
    coral(545, 343, 1.07, n === 2 ? mint : gold);
  art +=
    rocks(-12, 374, 0.98) +
    rocks(490, 377, 1) +
    bubbles(58, 205, 4) +
    bubbles(537, 152, 4) +
    bubbles(225, 82, 3);
  art += difference(
    118,
    68,
    32,
    fish(118, 68, 1.05, gold),
    n === 0 ? "" : fish(118, 68, 1.05, gold, false),
  );
  art += fish(62, 99, 0.63, pink) + fish(n === 1 ? 110 : 142, 115, 0.55, green);
  art += difference(
    464,
    53,
    26,
    fish(464, 53, -0.79, pink),
    fish(464, 53, -0.79, pink, false),
  );
  art += difference(511, 190, 18, bubbles(511, 190, 1));
  art +=
    n === 1
      ? difference(
          108,
          350,
          26,
          shell(108, 350, 1.1, gold),
          shell(108, 350, 1.1, mint),
        )
      : difference(
          108,
          350,
          26,
          star(108, 350, 1.18),
          star(108, 350, 1.18, mint),
        );
  art += difference(
    458,
    414,
    24,
    shell(458, 414, 1, pink),
    n === 0 ? "" : shell(458, 414, 1, cream),
  );
  art +=
    coral(6, 486, 1.13, "#ff805c") +
    leaves(590, 505, 1.12, "#68c595") +
    rocks(4, 477, 0.9) +
    rocks(510, 476, 0.9);
  art +=
    star(532, 385, 0.88, pink) +
    shell(176, 408, 0.88, cream) +
    star(266, 441, 0.72) +
    bubbles(405, 424, 2);
  art += difference(
    78,
    418,
    17,
    dot(78, 418, 12, cream, 3) + dot(74, 414, 4, "white"),
  );
  art += difference(
    368,
    46,
    15,
    star(368, 46, 0.62, cream),
    dot(368, 46, 7, cream, 2),
  );
  return {
    targets,
    art: `<g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</g>`,
  };
}
