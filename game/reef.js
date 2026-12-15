// Each illustration is composed in its own 600 by 470 sketchbook.
const Reef = (() => {
  const pen = "#242047", milk = "#fff6d6", honey = "#ffc448";
  const rose = "#ff7297", lagoon = "#4ee4c2", violet = "#a184f5";
  function draw(d, fill = "none", width = 4, stroke = pen) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke +
      '" stroke-width="' + width + '"/>';
  }
  function bead(x, y, rx, fill, ry = rx, line = 0) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + fill + '" stroke="' + pen + '" stroke-width="' + line + '"/>';
  }
  function tile(x, y, art, scale = 1, tilt = 0) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + tilt +
      ') scale(' + scale + ')">' + art + '</g>';
  }
  function series(count, make) {
    let ink = "";
    for (let i = 0; i < count; i++) ink += make(i);
    return ink;
  }
  function sparkle(size, color = milk) {
    return tile(0, 0, draw("M0 -18 Q2 -2 14 0 Q2 3 0 18 Q-3 3 -14 0 Q-2 -2 0 -18Z",color,0),size);
  }
  function anemone(tint, arms) {
    return series(arms, i => {
      const length = 0.73 + 0.24 * Math.cos(i * 4);
      return tile(0,0,draw("M-9 0 C-6 -31 -28 -61 -9 -94 Q-1 -108 7 -97 C-5 -58 20 -34 9 0Z",tint)
        + draw("M-3 -84 Q-7 -71 -3 -59","none",4,"#ffffff85"),length,22*i-11*(arms-1));
    });
  }
  function fan(color) {
    const lobes = series(7,i => tile(0,0,
      draw("M0 0 C-5 -34 -24 -81 0 -102 C25 -77 5 -25 0 0",color,3)
      + draw("M0 -10 Q-2 -49 0 -72","none",2),1-i%2*.2,21*(i-3)));
    return lobes + bead(0,0,16,pen,6);
  }
  function boulder(shade) {
    return draw("M-41 8 Q-49 -7 -28 -21 Q-12 -42 13 -27 Q32 -26 44 7 Q20 20 -41 8Z",shade)
      + draw("M-22 -15 Q-11 -27 4 -22","none",5,"#ffffff55");
  }
  function minnow(body, pattern, facing = 1) {
    const stripes = pattern ? draw("M-11 -13 Q-18 0 -11 13 L-2 16 Q-9 1 -2 -16Z",milk,2) : "";
    return '<g transform="scale(' + facing + ' 1)">' +
      draw("M-19 0 Q-48 -33 -40 0 Q-48 35 -19 0Z",body) +
      draw("M-26 0 Q-6 -31 29 -3 Q8 30 -26 0Z",body) + stripes +
      bead(14,-3,5,pen) + bead(15,-5,1.8,milk) + '</g>';
  }
  function scallop(tint) {
    return draw("M-9 15 Q-43 -7 -24 -13 Q-21 -25 -11 -19 Q0 -34 12 -19 Q25 -22 24 -11 Q41 -5 9 15Z",tint)
      + draw("M-23 -12 L-6 9 M-11 -18 L-2 9 M12 -18 L3 9 M24 -11 L7 9","none",2.4)
      + bead(0,14,12,milk,4,3);
  }
  function seaStar(tint) {
    return draw("M-9 -10 Q0 -49 10 -10 Q51 -13 16 7 Q28 47 0 19 Q-30 45 -16 6 Q-49 -14 -9 -10Z",tint)
      + bead(-6,1,3,pen) + bead(6,1,3,pen) + draw("M-3 6 q3 4 6 0","none",2);
  }
  function bubbles(count) {
    return series(count, i => tile(12*Math.sin(i*4),-24*i,
      draw("M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","#ffffff22",2,"#e5ffff")
      + bead(-3,-4,2.5,"white"),1-.13*i));
  }
  function backdrop(index, side) {
    const [surface, deep, ridge, sand] = [
      ["#70f6df","#1078c3","#176ba0","#ffc783"],
      ["#ffca76","#c04985","#8a4079","#ff9b73"],
      ["#7271ef","#1c225d","#282269","#a488e8"]
    ][index];
    const key = "depth" + side;
    let canvas = '<defs><linearGradient id="' + key + '" x2="0%" y2="100%">' +
      '<stop stop-color="' + surface + '"/><stop offset="1" stop-color="' + deep +
      '"/></linearGradient></defs><rect width="600" height="470" fill="url(#' + key + ')"/>';
    canvas += draw("M85 0 L-65 258 L-14 260 L123 0 M222 0 L44 301 L160 322 L288 0 M325 0 L202 340 L242 312 L343 0 M532 0 L368 343 L469 329 L576 0","#ffffff21",0);
    canvas += series(18, i => bead(38*i,6+6*Math.cos(i),20,"#ffffff54",4));
    canvas += series(56, i => bead((i*137+27)%599,(i*59+index*77)%335,1+i%3,"#ffffff63"));
    canvas += series(9, i => tile(22+i*75,363,
      draw("M-78 0 Q-91 -180 -51 -141 L-35 -91 Q-32 -256 -5 -217 L21 -129 Q70 -185 80 0Z",ridge,0),
      .46 + .28*Math.cos(i*2+index)));
    canvas += draw("M-9 344 Q81 290 224 347 T611 326 V490 H-9Z",sand);
    canvas += draw("M0 395 Q127 344 316 390 T600 366 V470 H0Z","#fff4bd61",0);
    canvas += series(50,i => bead((i*79)%599,366+(i*61)%100,2+i%5,i%2?"#fff9cf94":"#45264445",2));
    const leaves = [lagoon,"#acdf70","#49d4eb"][index];
    canvas += tile(4,363,fan(leaves),1.47,14) + tile(592,353,fan(leaves),1.35,-16);
    canvas += tile(53,358,anemone(index===2?rose:honey,5),1.03);
    canvas += tile(553,348,anemone(index===1?lagoon:rose,5),1.13);
    for (const edge of [0,490]) {
      canvas += series(4, i => tile(edge+i*35,363+8*Math.sin(6*i),boulder(i%2?"#655499":"#8173b1"),.76+i%2*.26));
    }
    return canvas;
  }
  function foreground(index) {
    const accent = [rose,lagoon,honey][index];
    return tile(12,491,anemone(accent,6),1.2,21)
      + tile(578,497,fan(accent),1.06,-27)
      + tile(52,474,boulder("#484c89"),1.35)
      + tile(567,466,boulder("#665c99"),1.2)
      + tile(179,434,scallop(milk),.71,14)
      + tile(512,383,seaStar(rose),.76,18);
  }
  return { pen,milk,honey,rose,lagoon,violet,draw,bead,tile,series,sparkle,
    minnow,bubbles,scallop,seaStar,backdrop,foreground };
})();
