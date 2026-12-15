// The capture tool reads these three bindings to direct its mouse.
const panels = Array.from(document.querySelectorAll(".spread svg"));
let targets = [], active = [];

const expedition = (() => {
  const find = selector => document.querySelector(selector);
  const ui = {
    sheet: find("dialog"), message: find("footer"), sound: find("#audio"),
    action: find("#advance"), clue: find("#help"), clock: find("#clock"),
    counter: find("#left"), dial: find(".gauge div"), lamps: find("#pearls")
  };
  const itinerary = [
    [2,3,1,6,7,0,4,5,8,9],
    [0,3,1,4,2,8,5,6,7,9],
    [0,9,1,3,5,8,2,4,6,7]
  ];
  const tales = [
    ["the captain winked","the hat badge got promoted",
     "the bowtie became a striped tie","a goldfish slipped away",
     "the pink fish lost its stripe","the tail spot faded",
     "someone inked an anchor on the whale","a pink shell washed away",
     "the pearl rolled off","a sparkle went out"],
    ["the pirate found his eyepatch","a tooth went missing",
     "a coin turned into a pearl","the chest lock went round",
     "the teal fish lost its stripe","a sparkle went out",
     "the shell bleached white","a bubble popped",
     "the pearl rolled off","a sparkle went out"],
    ["the tentacle bow got tied up","the flower lost two petals",
     "the starfish blushed pink","the pink fish lost its stripe",
     "the pearl rolled off","the moon filled up",
     "a sparkle went out","a spot vanished from her arm",
     "the golden shell sank","her freckles rearranged"]
  ];
  const guidance = "Click a difference on either side   •   H for hints   •   P to pause";
  const duration = 150000;
  let trip, dive, soundOn = true, synth;

  function playNotes(frequencies) {
    if (!soundOn || !window.AudioContext) return;
    synth ||= new AudioContext();
    if (synth.state === "suspended") synth.resume();
    for (const [step, hz] of frequencies.entries()) {
      const wave = synth.createOscillator();
      const envelope = synth.createGain();
      const begin = synth.currentTime + step * .105;
      wave.type = "sine";
      wave.frequency.setValueAtTime(hz, begin);
      wave.frequency.exponentialRampToValueAtTime(hz * 1.04, begin + .12);
      envelope.gain.setValueAtTime(.0001, begin);
      envelope.gain.linearRampToValueAtTime(.09, begin + .015);
      envelope.gain.exponentialRampToValueAtTime(.0001, begin + .36);
      wave.connect(envelope).connect(synth.destination);
      wave.start(begin);
      wave.stop(begin + .4);
    }
  }
  function paintSpeaker() {
    const symbol = soundOn ? "M18 9q4 4 0 8M21 5q8 8 0 16" : "M18 9l8 8M26 9l-8 8";
    ui.sound.setAttribute("aria-pressed", String(soundOn));
    ui.sound.innerHTML = '<svg viewBox="0 0 29 26" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path d="M3 10H8L14 5V21L8 16H3Z ' + symbol + '"/></svg>';
  }
  function choose(index) {
    const plan = itinerary[index];
    if (!trip.shuffle) return [...plan];
    const deck = targets.map((_, id) => id);
    for (let n = deck.length; n > 1; n--) {
      const pick = Math.trunc(Math.random() * n);
      [deck[pick], deck[n-1]] = [deck[n-1], deck[pick]];
    }
    if (plan.length >= deck.length) return deck;
    const chosen = deck.slice(0, plan.length);
    if (chosen.every(id => plan.includes(id))) chosen[0] = deck.at(-1);
    return chosen;
  }
  function illustrate(index, side) {
    const { tile, minnow, bubbles, backdrop, foreground } = Reef;
    const decor = tile(52,232,bubbles(4)) + tile(548,192,bubbles(3))
      + tile(535,55,minnow(Reef.milk,false,-1),.46,-8);
    const details = targets.map((part, id) => {
      const drawing = side === 1 && active.includes(id) ? part.second : part.first;
      return tile(part.x,part.y,drawing);
    }).join("");
    panels[side].innerHTML = '<g stroke-linejoin="round" stroke-linecap="round">' +
      backdrop(index,side) + decor + atlas[index].art + foreground(index) + details + '</g>';
  }
  function launch(index) {
    targets = atlas[index].details;
    active = choose(index);
    dive = {
      index, phase: "search", pending: new Set(active), credit: 2,
      deadline: performance.now() + duration, calls: 0, hint: null, found: []
    };
    find("#route").textContent = "DIVE 0" + (index + 1) + " / 03";
    find(".location h2").textContent = atlas[index].title;
    for (const side of [0,1]) illustrate(index,side);
    ui.lamps.replaceChildren(...active.map(() => document.createElement("i")));
    report();
    readClock();
  }
  function report() {
    const count = dive.pending.size;
    ui.counter.textContent = count + " remaining";
    Array.from(ui.lamps.children).forEach((lamp, n) => {
      lamp.classList.toggle("lit", n < active.length - count);
    });
    ui.clue.disabled = dive.credit === 0 || !!dive.hint || !count;
    ui.clue.textContent = "✦ Hint × " + dive.credit;
    ui.message.textContent = dive.found.length
      ? "Found so far: " + dive.found.join("  ·  ")
      : count === 1 ? "One more find to finish this dive!" : guidance;
  }
  function readClock() {
    if (dive.phase !== "search") return;
    const ms = Math.max(0, dive.deadline - performance.now());
    const seconds = Math.ceil(ms / 1000);
    const two = value => String(value).padStart(2,"0");
    ui.clock.textContent = seconds ? two(Math.floor(seconds/60)) + ":" + two(seconds%60) : "Zen";
    ui.dial.style.transform = "scaleX(" + ms/duration + ")";
    find(".watch").classList.toggle("urgent",seconds <= 15 && seconds > 0);
    if (!seconds && !dive.relaxed) {
      dive.relaxed = true;
      ui.message.textContent = "Zen mode   •   Keep finding differences at your own pace";
    }
    return seconds;
  }
  function overlay(board,x,y,kind,graphic) {
    const layer = document.createElementNS(board.namespaceURI,"g");
    layer.setAttribute("transform","translate(" + x + " " + y + ")");
    layer.setAttribute("pointer-events","none");
    layer.innerHTML = '<g class="' + kind + '">' + graphic + '</g>';
    board.append(layer);
    return layer;
  }
  function circleFind({x,y,r}) {
    const radius = r + 5;
    const check = Reef.tile(radius*.72,-radius*.72,
      Reef.bead(0,0,12,"#c7ff54",12,3) +
      Reef.draw("M-6 0L-2 5L7 -5","none",3.5));
    const ring = '<circle fill="none" stroke="#c7ff54" stroke-width="5" r="' + radius + '"/>';
    for (const board of panels) {
      overlay(board,x,y,"mark",Reef.bead(0,0,radius,"none",radius,10) + ring + check);
    }
  }
  function retireHint() {
    if (!dive.hint) return;
    clearTimeout(dive.hint.timer);
    for (const layer of dive.hint.layers) layer.remove();
    dive.hint = null;
    report();
  }
  function suggest() {
    if (dive.phase !== "search" || ui.clue.disabled) return;
    const available = [...dive.pending];
    const id = available[dive.calls++ % available.length];
    const {x,y} = targets[id];
    const ring = '<circle r="72" fill="#ffdf4730" stroke="#fff697" stroke-dasharray="11 6" stroke-width="6"/>';
    dive.hint = {
      id, layers: panels.map(board => overlay(board,x+13,y-12,"scan",ring)),
      until: performance.now() + 3800,
      timer: setTimeout(retireHint,3800)
    };
    trip.hints++;
    dive.credit--;
    report();
    ui.message.textContent = "Search the two golden circles";
    playNotes([392,523,659]);
  }
  function showCard(label,heading,body,action) {
    find("#badge").textContent = label;
    find("#heading").textContent = heading;
    find("dialog p").textContent = body;
    ui.action.textContent = action;
    ui.sheet.showModal();
  }
  function finish() {
    const time = readClock();
    const bonus = dive.credit * 25;
    const points = active.length * 100 + time + bonus;
    trip.points += points;
    dive.phase = "complete";
    ui.message.textContent = "All matched!   + " + points + " points";
    setTimeout(() => {
      playNotes([523,659,784,1046]);
      if (dive.index === atlas.length - 1) {
        showCard("30 OF 30 FOUND","Reef explored!",
          trip.points + " points earned. Hints used: " + trip.hints +
          ". Misses: " + trip.misses + ". Shuffle and hunt them in a new order.",
          "Shuffle & play again");
      } else {
        showCard("DIVE " + (dive.index+1) + " COMPLETE",points + " points",
          "Time bonus +" + time + " • Hint bonus +" + bonus +
          ". Next stop — " + atlas[dive.index+1].title + ".", "Continue →");
      }
    },750);
  }
  function inspect(event) {
    if (dive.phase !== "search") return;
    const board = event.currentTarget;
    const point = board.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(board.getScreenCTM().inverse());
    const hit = active.find(id => {
      const {x,y,r} = targets[id];
      return (x-local.x)**2 + (y-local.y)**2 <= (r+9)**2;
    });
    if (hit === undefined) {
      const cross = overlay(board,local.x,local.y,"miss",
        Reef.bead(0,0,14,"#af3059",14,2) + Reef.draw("M-6 -6L6 6M6 -6L-6 6","none",4,"white"));
      setTimeout(() => cross.remove(),500);
      trip.misses++;
      dive.deadline -= 3000;
      ui.message.textContent = readClock() ? "Same on both sides   •   −3s" : "Keep looking   •   Zen mode";
      playNotes([165]);
      return;
    }
    if (!dive.pending.delete(hit)) return;
    dive.found.push(tales[dive.index][hit]);
    if (dive.hint?.id === hit) retireHint();
    circleFind(targets[hit]);
    report();
    playNotes([494,660 + (active.length-dive.pending.size)*55]);
    if (!dive.pending.size) finish();
  }
  function freeze() {
    if (dive.phase === "hold") return proceed();
    if (dive.phase !== "search") return;
    dive.stopped = performance.now();
    if (dive.hint) {
      clearTimeout(dive.hint.timer);
      dive.hint.left = Math.max(0,dive.hint.until - dive.stopped);
    }
    dive.phase = "hold";
    showCard("DIVE PAUSED",atlas[dive.index].title,
      "Each find earns 100 points. Keep one point per spare second and 25 per unused hint. The search continues after the timer ends.",
      "Back to the reef");
  }
  function proceed() {
    ui.sheet.close();
    if (dive.phase === "hold") {
      dive.deadline += performance.now() - dive.stopped;
      dive.phase = "search";
      if (dive.hint) {
        dive.hint.until = performance.now() + dive.hint.left;
        dive.hint.timer = setTimeout(retireHint,dive.hint.left);
      }
    } else if (dive.index + 1 < atlas.length) launch(dive.index + 1);
    else begin(true);
  }
  function begin(shuffle) {
    trip = {shuffle, points:0, hints:0, misses:0};
    launch(0);
  }
  function toggleSound() {
    soundOn = !soundOn;
    paintSpeaker();
    playNotes([740]);
  }
  panels.forEach(board => board.addEventListener("click",inspect));
  ui.action.addEventListener("click",proceed);
  ui.clue.addEventListener("click",suggest);
  ui.sound.addEventListener("click",toggleSound);
  find("#hold").addEventListener("click",freeze);
  ui.sheet.addEventListener("cancel",event => {
    event.preventDefault();
    if (dive.phase === "hold") proceed();
  });
  document.addEventListener("visibilitychange",() => {
    if (document.hidden && dive.phase === "search") freeze();
  });
  document.addEventListener("keydown",event => {
    if (event.repeat || event.altKey || event.metaKey || event.ctrlKey) return;
    const shortcuts = {h:suggest,p:freeze,m:toggleSound};
    shortcuts[event.key.toLowerCase()]?.();
  });
  paintSpeaker();
  begin(false);
  setInterval(readClock,80);
})();
