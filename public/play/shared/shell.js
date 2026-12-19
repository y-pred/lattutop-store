/* Shared by every game page. A game only needs:
     <body data-game="slug">, games.js, this file,
     and LattuPlay.finish("Winner text") when the game ends. */
(function () {
  const games = window.LATTU_GAMES || [];
  const slug = document.body.dataset.game;
  const game = games.find((g) => g.slug === slug);

  // Reaches Google Analytics only once its snippet is added to these pages.
  function track(event, extra) {
    const data = { game: slug || "hub", ...extra };
    if (window.gtag) window.gtag("event", event, data);
    (window.dataLayer = window.dataLayer || []).push({ event, ...data });
  }

  // One card per recommended product. A game lists them in `dolls`
  // (falls back to the single `doll`).
  function dollCard(where) {
    if (!game) return null;
    const wrap = document.createElement("div");
    wrap.className = "dolls";
    (game.dolls || [game.doll]).forEach((d) => {
      const el = document.createElement("div");
      el.className = "doll";
      el.innerHTML = `<img src="${d.image}" alt="${d.name}" loading="lazy"><b>${d.name} · ${d.price}</b>
        <a class="btn" href="${d.url}?utm_source=play&utm_medium=${where}&utm_campaign=${slug}">${d.cta || "Bring the story home"}</a>`;
      el.querySelector("a").addEventListener("click", () => track("doll_click", { product: d.name }));
      wrap.append(el);
    });
    return wrap;
  }

  const header = document.createElement("header");
  header.className = "lt";
  header.innerHTML = `<a href="/play">🪵 LattuTop Play</a><a class="shop" href="https://www.lattutop.com/kids">Peg dolls →</a>`;
  document.body.prepend(header);

  const slot = document.querySelector("[data-doll]");
  if (slot && game) slot.append(dollCard("page"));

  window.LattuPlay = {
    track,
    finish(message) {
      track("game_complete");
      const dlg = document.createElement("dialog");
      dlg.innerHTML = `<h2></h2>`;
      dlg.querySelector("h2").textContent = message;
      dlg.append(dollCard("win"));
      const again = document.createElement("button");
      again.className = "btn alt";
      again.style.marginTop = "12px";
      again.textContent = "Play again";
      again.onclick = () => location.reload();
      dlg.append(again);
      document.body.append(dlg);
      dlg.showModal();
    },
  };
  track(slug ? "game_open" : "hub_open");
})();
