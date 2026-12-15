const atlas = (() => {
  const { draw: line, tile: at, bead: spot, pen, milk, honey, rose, lagoon,
    violet, series, sparkle, minnow, bubbles, scallop, seaStar } = Reef;

  // Each detail carries both drawings and its center in picture coordinates.
  const detail = (x,y,r,first,second = "") => ({ x,y,r,first,second });
  const eye = spot(0,0,12,pen,16) + spot(-4,-6,5,"white") + spot(4,4,2,milk);
  const blink = line("M-12 3 Q0 -13 12 3","none",6);
  const smile = line("M-16 0 Q0 23 16 0","none",5);
  const cheek = spot(0,0,16,"#ff7294",7);
  const pearl = spot(0,0,13,milk,13,3) + spot(-4,-4,5,"white");
  const rivet = spot(0,0,6,honey,6,2);
  function pennant(shade) {
    return line("M0 -6 Q30 -25 44 -11 L37 0 Q47 28 0 7 Q-50 27 -38 -4 L-43 -18 Q-21 -26 0 -6Z",shade)
      + spot(0,0,12,honey,12,4);
  }
  function captain() {
    const blue = "#60bcfa";
    const tie = line("M-9 -9 H9 L17 24 L0 39 L-17 24Z",rose)
      + line("M-10 1 L9 -6 L11 1 L-12 10Z M-14 19 L13 9 L15 16 L-13 27Z",milk,0)
      + line("M-15 -19 H15 L9 -4 H-9Z",rose);
    const badge = line("M-16 -15 H16 V0 Q15 12 0 19 Q-15 12 -16 0Z",honey,3)
      + line("M-9 -3 L0 4 L9 -3","none",4);
    const anchor = spot(0,-15,5,blue,5,4)
      + line("M0 -10 V17 M-9 -5 H9 M-17 4 Q0 30 17 4 M-17 12 V4 L-9 6 M17 12 V4 L9 6");
    const tail = line("M371 224 Q444 255 441 192 Q384 164 417 117 Q464 123 462 166 Q480 123 523 133 Q523 192 476 194 Q483 291 387 303Z",blue)
      + line("M419 130 Q450 145 452 175 M505 144 Q479 156 474 174","none",4,"#c1f7ff");
    const body = line("M150 224 C151 95 336 70 388 184 Q421 247 465 214 Q470 293 359 327 C257 363 136 323 150 224Z",blue)
      + line("M162 282 Q264 238 360 278 Q407 301 450 257 Q417 322 304 335 Q201 344 162 282Z",milk,3)
      + line("M207 274 Q220 306 246 320 M255 267 Q262 303 291 326 M306 272 Q309 300 338 319","none",3,"#d39471")
      + line("M352 255 Q425 244 404 302 Q375 321 352 255Z","#408be4")
      + line("M176 181 Q192 152 213 151","none",10,"#abf7fa");
    const hat = line("M-56 -1 Q-96 -26 -66 -46 Q-43 -65 -13 -54 Q17 -72 44 -51 Q101 -46 53 0Z",milk)
      + line("M-57 -10 H56 L48 14 H-47Z","#3d4282")
      + line("M-44 -39 L-31 -21 M34 -40 L27 -22","none",3);
    return {
      title: "Captain’s Cove",
      art: tail + body + at(263,117,hat,1,-10) + at(212,221,eye)
        + at(263,231,smile) + at(195,245,cheek) + at(332,245,cheek)
        + at(79,116,minnow(rose,false),.59,9) + at(40,149,minnow(honey,true),.46)
        + at(388,364,bubbles(2)) + at(108,351,seaStar(honey)),
      details: [
        detail(315,221,21,eye,blink),
        detail(263,117,19,at(0,0,seaStar(honey),.59),at(0,0,badge,1,-10)),
        detail(271,293,40,pennant(rose),tie),
        detail(118,69,37,at(0,0,minnow(honey,true),1.1,-8)),
        detail(469,58,26,at(0,0,minnow(rose,true,-1),.8),at(0,0,minnow(rose,false,-1),.8)),
        detail(432,160,15,spot(0,0,8,milk)),
        detail(367,215,23,anchor),
        detail(443,408,27,at(0,0,scallop(rose),1,-12)),
        detail(238,390,15,pearl),
        detail(363,56,17,sparkle(.93))
      ]
    };
  }
  function salvage() {
    const timber = line("M174 286 L421 286 L405 388 H190Z","#ae523a")
      + line("M185 341 H411 M188 368 H408","none",3)
      + line("M168 292 H426 V321 H168Z",honey)
      + series(2,i => at(213+i*170,354,line("M-11 -32 H11 V35 H-11Z",honey)
          + at(0,-18,rivet) + at(0,19,rivet)));
    const keyhole = spot(0,-6,8,pen) + line("M0 -5 V11","none",7);
    const square = line("M-27 -23 H27 V23 H-27Z",honey) + keyhole;
    const round = spot(0,0,25,honey,25,4) + keyhole;
    const patch = line("M-19 -32 Q-3 -5 27 15","none",6)
      + line("M-22 -14 Q0 -20 22 -14 V1 C22 29 -22 29 -22 1Z",pen)
      + line("M-13 -7 L-6 -8","none",3,milk);
    const teeth = count => series(count,i => at(15*(i-(count-1)/2),0,
      line("M-7 -7 H7 V4 Q7 10 0 10 Q-7 10 -7 4Z","white",3)));
    const spikes = series(22,i => at(299,187,
      line("M-16 -95 Q-5 -116 0 -135 Q14 -114 19 -92Z","#ff884f"),1,i*360/22));
    const fins = line("M191 191 C133 142 105 203 137 219 Q171 240 203 213Z M409 190 C484 146 478 232 434 222 L398 210Z","#ff8855")
      + line("M139 192 L166 202 M449 190 L429 201","none",3);
    const fish = spot(299,187,111,honey,109,5)
      + spot(299,224,90,"#fff1bd",69)
      + at(246,179,eye)
      + at(228,208,cheek) + at(368,208,cheek)
      + spot(299,207,24,"#ff8968",16,4) + spot(299,207,19,pen,11)
      + line("M198 143 Q261 93 397 137 Q375 69 296 70 Q222 72 198 143Z",rose)
      + line("M211 117 Q153 101 166 68 Q201 61 219 102 Q191 46 237 39 Q252 88 218 118Z",rose);
    const coin = spot(0,0,16,honey,14,3) + spot(0,0,10,"#ed8f34",9) + sparkle(.48);
    return {
      title: "Sunset Salvage",
      art: timber + fins + spikes + fish
        + at(299,95,seaStar(milk),.74,-8)
        + series(10,i => at(182+i*26,290+8*Math.sin(i*2),coin,1,i*8))
        + at(115,118,bubbles(3)) + at(404,399,coin)
        + at(525,112,minnow(honey,false,-1),.6,11),
      details: [
        detail(352,179,33,eye,patch),
        detail(299,206,22,teeth(2),teeth(1)),
        detail(148,339,20,coin,pearl),
        detail(298,326,34,square,round),
        detail(459,57,23,at(0,0,minnow(lagoon,true,-1),.8),at(0,0,minnow(lagoon,false,-1),.8)),
        detail(80,208,18,sparkle(1.1)),
        detail(460,414,24,scallop(rose),scallop(milk)),
        detail(196,90,16,spot(0,0,8,milk)),
        detail(270,425,17,pearl),
        detail(397,50,16,sparkle(.83))
      ]
    };
  }
  function bloom() {
    const strand = color => line("M0 0 C-47 39 48 75 0 119","none",22)
      + line("M0 0 C-47 39 48 75 0 119","none",14,color);
    const bell = line("M167 213 C167 31 431 19 433 213 Q431 254 389 231 Q363 262 343 232 Q301 270 266 232 Q235 264 208 231 Q165 251 167 213Z","#e583ee")
      + line("M180 194 C192 46 416 44 421 194 Q298 147 180 194Z","#ffa7e1",0)
      + line("M201 148 Q216 116 240 110","none",9,"#ffe1fb")
      + at(246,186,eye) + at(354,186,eye) + at(300,195,smile)
      + at(230,208,cheek) + at(370,208,cheek);
    function flower(tint,count = 5) {
      return series(count,i => at(0,0,spot(0,-17,10,tint,14,3),1,360*i)) + rivet;
    }
    const moon = line("M12 -25 Q-7 4 22 18 Q-8 38 -24 8 Q-34 -25 12 -25Z",milk,3);
    return {
      title: "Midnight Bloom",
      art: series(6,i => at(214+i*34,226,strand(i%2?lagoon:rose),i%2?.87:1.08))
        + bell + at(395,110,flower(rose),.59) + at(508,142,minnow(violet,false,-1),.58)
        + at(142,399,flower(rose),.8) + at(377,421,flower(lagoon),.72)
        + series(7,i => at(54+i*77,28+(i*79)%43,sparkle(.55))),
      details: [
        detail(323,309,28,at(0,0,pennant(honey),.65,12),
          at(0,0,line("M-14 -12 H14 V12 H-14Z",honey) + line("M-10 6 L10 -6"),1,12)),
        detail(363,91,31,at(0,0,flower(lagoon),.96,15),at(0,0,flower(lagoon,3),.96,15)),
        detail(463,247,22,at(0,0,seaStar(honey),.78),at(0,0,seaStar(rose),.78)),
        detail(130,79,23,at(0,0,minnow(rose,true),.83),at(0,0,minnow(rose,false),.83)),
        detail(98,354,18,pearl),
        detail(117,188,28,moon,spot(0,0,26,milk,26,3)),
        detail(433,366,16,sparkle(.9)),
        detail(204,256,18,spot(0,0,9,milk,9,3)),
        detail(255,405,19,at(0,0,scallop(honey),.78)),
        detail(300,127,39,
          series(3,i => spot(29*(i-1),i===1?-6:2,8,milk)),
          line("M-37 7 L-19 -9 L0 7 L19 -9 L37 7","none",9,milk))
      ]
    };
  }
  return [captain(),salvage(),bloom()];
})();
