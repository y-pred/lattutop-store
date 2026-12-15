(function () {
  const SIZE = 1254, GOAL = 100; // board.webp is 1254px square
  const $ = (id) => document.getElementById(id);

  // Centre of every square on the board art, in image pixels.
  const POS = [null, [103, 172]];
  const row = (y, xs) => xs.forEach((x) => POS.push([x, y]));
  row(186, [242, 344, 445, 542, 638, 735, 838, 947, 1055]);            // 2-10
  row(263, [1125, 1027, 908, 792, 668, 544, 445, 344, 242, 139]);      // 11-20
  POS.push([119, 352]);                                                // 21
  row(367, [272, 427, 512, 647, 781, 866, 951, 1036, 1121]);           // 22-30
  row(478, [1025, 901, 822, 743, 604, 464, 385, 306, 227, 140]);       // 31-40
  row(582, [176, 320, 393, 465, 538, 610, 785, 961, 1033, 1113]);      // 41-50
  row(678, [1122, 1030, 927, 823, 720, 616, 513, 409, 272, 141]);      // 51-60
  POS.push([129, 762]);                                                // 61
  row(774, [227, 328, 421, 514, 605, 770, 926, 1008, 1096]);           // 62-70
  row(858, [1042, 959, 874, 789, 703, 618, 533, 448, 363, 213]);       // 71-80
  POS.push([179, 938]);                                                // 81
  row(948, [273, 373, 472, 571, 670, 770, 869, 968, 1056]);            // 82-90
  row(1036, [1000, 870, 744, 681, 618, 555, 492, 429, 366, 243]);      // 91-100

  // The route runs from top right to bottom right, so flip the columns above.
  POS.forEach((p) => p && (p[0] = SIZE - p[0]));

  // Special squares, exactly as printed on the board. to = move there, skip = miss a turn.
  const EVENTS = {
    13: { to: 3, icon: "🐍", title: "Snake!", text: "Go back to 3." },
    15: { skip: true, icon: "🌳", title: "Lost in the forest", text: "Skip 1 turn." },
    22: { to: 24, icon: "🛖", title: "Panchvati", text: "Enjoy the forest. Move ahead 2." },
    25: { to: 23, icon: "⚠️", title: "Surpanakha", text: "Go back 2." },
    31: { skip: true, icon: "👹", title: "Rakshasa attack!", text: "Miss a turn." },
    35: { to: 40, icon: "🦅", title: "Jatayu's flight!", text: "Fly to 40." },
    41: { to: 43, icon: "🦍", title: "Bali encounter", text: "Move ahead 2." },
    47: { to: 50, icon: "🐒", title: "Meet Hanuman", text: "Move ahead 3." },
    59: { skip: true, icon: "🌲", title: "Dandakaranya", text: "Lost in the forest. Skip 1 turn." },
    67: { skip: true, icon: "👹", title: "Rakshasa encounter!", text: "Miss a turn." },
    80: { skip: true, icon: "🌉", title: "Build Ram Setu", text: "Miss a turn." },
    92: { to: 82, icon: "🏹", title: "Lakshman Shakti", text: "Go back to 82." },
  };
  const COLOURS = [["Red", "#d62d20"], ["Blue", "#1668d8"], ["Green", "#1f9d3a"], ["Yellow", "#f2b705"]];
  const DICE = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  let players = [], turn = 0, busy = false, zoom = true;
  const wait = (ms) => new Promise((r) => setTimeout(r, window.LATTU_FAST ? 1 : ms));
  const say = (text) => ($("msg").textContent = text);

  function place() {
    players.forEach((p) => {
      const mates = players.filter((q) => q.pos === p.pos);
      const i = mates.indexOf(p);
      const dx = mates.length > 1 ? (i % 2 ? 17 : -17) : 0;
      const dy = mates.length > 2 ? (i < 2 ? -15 : 15) : 0;
      p.el.style.left = ((POS[p.pos][0] + dx) / SIZE) * 100 + "%";
      p.el.style.top = ((POS[p.pos][1] + dy) / SIZE) * 100 + "%";
    });
  }

  // Zoomed view keeps the moving peg in the middle without showing past the board's edges.
  function focus() {
    const k = zoom ? 2.3 : 1;
    const [x, y] = POS[players[turn].pos];
    const shift = (v) => Math.min(0, Math.max(1 - k, 0.5 - (v / SIZE) * k)) * 100;
    $("board").style.transform = `translate(${shift(x)}%, ${shift(y)}%) scale(${k})`;
  }

  function showTurn() {
    const p = players[turn];
    $("who").innerHTML = players
      .map((q, i) => `<span class="${i === turn ? "on" : ""}"><i style="background:${q.colour}"></i>${q.name} · ${q.pos}${q.skip ? " ⏸" : ""}</span>`)
      .join("");
    $("roll").textContent = p.skip ? `${p.name} misses this turn. Pass` : `${p.name}: roll the dice`;
    $("roll").style.background = p.colour;
    $("roll").style.color = p.name === "Yellow" ? "#3b2416" : "#fff";
    players.forEach((q) => q.el.classList.toggle("active", q === p));
    focus();
  }

  async function popup(e, p) {
    $("card").innerHTML = `<span>${e.icon}</span><b>${e.title}</b>${p.name}: ${e.text}`;
    $("card").hidden = false;
    await wait(1800);
    $("card").hidden = true;
  }

  async function roll() {
    if (busy) return;
    busy = true;
    $("roll").disabled = true;
    const p = players[turn];
    if (p.skip) {
      p.skip = false;
      say(`${p.name} waited out the turn.`);
    } else {
      for (let i = 0; i < 6; i++) { $("die").textContent = DICE[Math.floor(Math.random() * 6)]; await wait(70); }
      const dice = 1 + Math.floor(Math.random() * 6);
      $("die").textContent = DICE[dice - 1];
      say(`${p.name} rolled ${dice}.`);
      const target = Math.min(GOAL, p.pos + dice);
      while (p.pos < target) { p.pos++; place(); focus(); await wait(260); }
      // Keep applying squares in case one move lands on another special square.
      let e;
      while ((e = EVENTS[p.pos])) {
        await popup(e, p);
        say(`${e.title}: ${p.name}, ${e.text.toLowerCase()}`);
        if (e.skip) { p.skip = true; break; }
        p.pos = e.to; place(); focus(); await wait(600);
      }
      if (p.pos === GOAL) {
        showTurn();
        return window.LattuPlay.finish(`${p.name} reached Lanka first! 🎉`);
      }
    }
    await wait(500);
    turn = (turn + 1) % players.length;
    showTurn();
    busy = false;
    $("roll").disabled = false;
  }

  document.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => {
    players = COLOURS.slice(0, +b.dataset.n).map(([name, colour]) => {
      const el = document.createElement("div");
      el.className = "peg";
      el.style.setProperty("--c", colour);
      $("board").append(el);
      return { name, colour, pos: 1, skip: false, el };
    });
    $("setup").hidden = true;
    $("game").hidden = false;
    document.querySelector("[data-doll]").hidden = true;
    place();
    showTurn();
    say("Everyone starts at Ayodhya.");
    window.LattuPlay.track("game_start");
  }));
  $("roll").addEventListener("click", roll);
  $("zoom").addEventListener("click", () => {
    zoom = !zoom;
    $("zoom").textContent = zoom ? "See full board" : "Follow my peg";
    focus();
  });
})();
