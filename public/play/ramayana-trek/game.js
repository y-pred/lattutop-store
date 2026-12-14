(function () {
  const GOAL = 36, COLS = 6;
  const HEROES = [["Ram", "🏹"], ["Lakshman", "🛡️"], ["Hanuman", "🐒"]];
  // from: [to, what happened]
  const JUMPS = {
    3: [11, "Guha the boatman rows you across the Ganga."],
    8: [2, "The golden deer leads you the wrong way."],
    14: [20, "Jatayu tells you which way Sita was taken."],
    17: [10, "Surpanakha stirs up trouble. Go back."],
    19: [27, "Hanuman leaps across the ocean!"],
    25: [18, "The sea is rough. Back to the shore."],
    28: [33, "The vanar army builds the bridge to Lanka."],
    34: [24, "Kumbhakarna wakes up and blocks the road."],
  };
  const $ = (id) => document.getElementById(id);
  let players = [], turn = 0, busy = false;

  function draw() {
    const board = $("board");
    board.innerHTML = "";
    for (let row = COLS - 1; row >= 0; row--) {
      for (let col = 0; col < COLS; col++) {
        const n = row * COLS + (row % 2 ? COLS - col : col + 1);
        const jump = JUMPS[n];
        const sq = document.createElement("div");
        sq.className = "sq" + (jump ? (jump[0] > n ? " up" : " down") : "") + (n === GOAL ? " goal" : "");
        const here = players.filter((p) => p.pos === n).map((p) => p.icon).join("");
        sq.innerHTML = `<i>${n}</i>${n === GOAL ? "🌸" : jump ? (jump[0] > n ? "⬆" : "⬇") : ""}<em>${here}</em>`;
        board.append(sq);
      }
    }
  }

  const prompt = () => `${players[turn].icon} ${players[turn].name}'s turn`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function roll() {
    if (busy) return;
    busy = true;
    $("roll").disabled = true;
    const p = players[turn];
    const dice = 1 + Math.floor(Math.random() * 6);
    p.pos = Math.min(GOAL, p.pos + dice);
    let text = `${p.icon} ${p.name} rolled a ${dice}.`;
    $("msg").textContent = text;
    draw();
    const jump = JUMPS[p.pos];
    if (jump) {
      await wait(700);
      p.pos = jump[0];
      text += " " + jump[1];
      $("msg").textContent = text;
      draw();
    }
    if (p.pos === GOAL) return window.LattuPlay.finish(`${p.icon} ${p.name} reached Sita!`);
    turn = (turn + 1) % players.length;
    $("msg").textContent = `${text} Next: ${prompt()}.`;
    busy = false;
    $("roll").disabled = false;
  }

  document.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => {
    players = HEROES.slice(0, +b.dataset.n).map(([name, icon]) => ({ name, icon, pos: 1 }));
    $("setup").hidden = true;
    $("game").hidden = false;
    document.querySelector("[data-doll]").hidden = true;
    $("msg").textContent = prompt();
    draw();
    window.LattuPlay.track("game_start");
  }));
  $("roll").addEventListener("click", roll);
})();
