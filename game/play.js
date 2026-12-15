const $ = (s) => document.querySelector(s);
const panels = [...document.querySelectorAll("article svg")];
const dialog = $("dialog");
let level = 0,
  round = 0,
  active,
  targets,
  found,
  hints,
  remaining,
  last,
  mode,
  total = 0,
  mistakes = 0,
  used = 0,
  muted = false,
  audio;
const intro =
  "Spot the differences in either picture   •   H for a hint   •   P to pause";
function soundIcon() {
  $("#sound").innerHTML =
    '<svg viewBox="0 0 24 24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="' +
    (muted ? "M16 10l5 5m0-5l-5 5" : "M16 8q4 4 0 8m3-11q7 7 0 14") +
    '"/></svg>';
}
function chime(...notes) {
  if (muted || !window.AudioContext) return;
  audio ??= new AudioContext();
  notes.forEach((freq, i) => {
    let o = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime + i * 0.09;
    o.frequency.value = freq;
    gain.gain.setValueAtTime(0.075, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    o.connect(gain).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.46);
  });
}
function start() {
  const sets = [
    [0, 2, 3, 6, 7],
    [0, 1, 2, 4, 6, 8],
    [0, 1, 2, 3, 5, 8, 9],
  ];
  active = sets[level];
  if (round) {
    let pool = Array.from({ length: 10 }, (_, i) => i);
    active = active.map(
      () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0],
    );
  }
  found = new Set();
  hints = 2;
  remaining = 90;
  mode = "play";
  last = performance.now();
  $("#stage").textContent = "DIVE 0" + (level + 1) + " / 03";
  $("#title").textContent = dives[level];
  $("#note").textContent = intro;
  panels.forEach((svg, i) => {
    const scene = paint(level, i, active);
    targets = scene.targets;
    svg.innerHTML = scene.art;
  });
  update();
  tick();
}
function update() {
  $("#left").textContent = active.length - found.size + " remaining";
  $("#pips").innerHTML = repeat(
    active.length,
    (i) => `<span class="${i < found.size ? "filled" : ""}"></span>`,
  );
  $("#hint").textContent = "✦ Hint · " + hints;
  $("#hint").disabled = !hints || !!$(".clue");
}
function tick() {
  if (mode !== "play") return;
  let now = performance.now();
  remaining = Math.max(0, remaining - (now - last) / 1000);
  last = now;
  const sec = Math.ceil(remaining);
  $("#time").textContent = sec
    ? "0" + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0")
    : "Zen";
  $("#bar").style.width = (remaining / 90) * 100 + "%";
  $("#bar").style.background = remaining < 20 ? pink : mint;
}
function modal(state, tag, title, message, label) {
  mode = state;
  $("#tag").textContent = tag;
  $("h2").textContent = title;
  $("p").textContent = message;
  $("#advance").textContent = label;
  dialog.showModal();
}
function pauseGame() {
  if (mode === "play") {
    tick();
    modal(
      "pause",
      "DIVE 0" + (level + 1),
      "Dive paused",
      "Find each change before the clock runs out for bonus points. After that, keep exploring in Zen mode.",
      "Resume",
    );
  } else if (mode === "pause") $("#advance").click();
}
function clearClue() {
  document.querySelectorAll(".clue").forEach((e) => e.remove());
}
function stamp(svg, x, y, r, type) {
  let drawing =
    type === "miss"
      ? path("M-8 -8L8 8M-8 8L8 -8", "none", 6)
      : type === "clue"
        ? `<circle r="67" stroke-dasharray="9 8" stroke-width="5" stroke="#fff18c" fill="#ffe56133"/>`
        : dot(0, 0, r, "none", 9) +
          `<circle r="${r}" stroke="#beff57" stroke-width="5" fill="none"/>` +
          group(
            r * 0.76,
            -r * 0.76,
            1,
            dot(0, 0, 12, "#beff57", 3) + path("M-5 0l4 4 7-8", "none", 3),
          );
  svg.insertAdjacentHTML(
    "beforeend",
    group(
      x,
      y,
      1,
      `<g class="${type}" stroke="${type === "miss" ? "#ff385f" : ink}" stroke-linecap="round">${drawing}</g>`,
    ),
  );
  if (type !== "mark") {
    let el = svg.lastElementChild;
    setTimeout(() => el.remove(), type === "miss" ? 560 : 3300);
  }
}
function guess(svg, e) {
  if (mode !== "play") return;
  // Settle elapsed time at the click, including the final scoring click.
  tick();
  const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    svg.getScreenCTM().inverse(),
  );
  const match = active.find(
    (i) => Math.hypot(x - targets[i].x, y - targets[i].y) <= targets[i].r + 8,
  );
  if (match === undefined) {
    stamp(svg, x, y, 0, "miss");
    chime(155);
    mistakes++;
    remaining = Math.max(0, remaining - 3);
    tick();
    $("#note").textContent = remaining
      ? "No change there   •   −3 seconds"
      : "Zen mode   •   Take your time";
    return;
  }
  if (found.has(match)) return;
  found.add(match);
  clearClue();
  const t = targets[match];
  panels.forEach((p) => stamp(p, t.x, t.y, t.r + 4, "mark"));
  update();
  chime(440 + found.size * 55, 880 + found.size * 55);
  $("#note").textContent =
    found.size === active.length - 1 ? "One last detail to go…" : intro;
  if (found.size === active.length) {
    mode = "finish";
    const score = 100 * found.size + Math.ceil(remaining) + hints * 25;
    total += score;
    setTimeout(() => {
      chime(523, 659, 784, 1047);
      if (level === 2)
        modal(
          "won",
          "ALL 18 FOUND",
          "Reef complete!",
          total +
            " points • " +
            used +
            " hints • " +
            mistakes +
            " misses. Play again for a new mix of differences.",
          "Shuffle & replay",
        );
      else
        modal(
          "next",
          "DIVE COMPLETE",
          dives[level],
          score +
            " points including " +
            Math.ceil(remaining) +
            " for time and " +
            hints * 25 +
            " for saved hints.",
          "Next dive →",
        );
    }, 800);
  }
}
panels.forEach((svg) => (svg.onclick = (e) => guess(svg, e)));
$("#advance").onclick = () => {
  dialog.close();
  if (mode === "pause") {
    last = performance.now();
    mode = "play";
    return;
  }
  if (mode === "won") {
    round++;
    total = used = mistakes = level = 0;
  } else level++;
  start();
};
$("#hint").onclick = () => {
  // A double click should never spend both hints on a single search.
  if (mode !== "play" || !hints || $(".clue")) return;
  const unseen = active.filter((i) => !found.has(i));
  const t = targets[unseen[(hints - 1) % unseen.length]];
  hints--;
  used++;
  chime(494, 659);
  panels.forEach((p) => stamp(p, t.x + 17, t.y - 16, 0, "clue"));
  update();
  $("#note").textContent = "Look inside the golden rings";
  setTimeout(() => {
    if ($(".clue")) return;
    $("#hint").disabled = !hints;
    if ($("#note").textContent.startsWith("Look inside"))
      $("#note").textContent =
        found.size === active.length - 1 ? "One last detail to go…" : intro;
  }, 3400);
};
$("#sound").onclick = () => {
  muted = !muted;
  soundIcon();
  chime(659);
};
$("#pause").onclick = pauseGame;
dialog.oncancel = (e) => {
  e.preventDefault();
  if (mode === "pause") pauseGame();
};
document.onkeydown = (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if (key === "p") pauseGame();
  if (key === "h") $("#hint").click();
  if (key === "m") $("#sound").click();
};
document.onvisibilitychange = () => {
  if (document.hidden && mode === "play") pauseGame();
};
soundIcon();
start();
setInterval(tick, 100);
