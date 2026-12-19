/* The list of games. To add one: make a folder play/<slug>/ with an index.html,
   then add an entry here. status: "live" or "soon". */
(function () {
  const ramayanaCombo = {
    name: "Ramayana Dolls Combo",
    price: "₹899", // keep in step with the product page
    url: "https://www.lattutop.com/products/ramayana-combo",
    image: "https://cdn.shopify.com/s/files/1/0680/3331/5121/files/5_a20ec986-6fcd-4b4c-91af-220c7005b160.png?v=1692363452&width=533",
  };
  const boardGame = {
    name: "Journey to Lanka Board Game",
    price: "₹299",
    url: "https://www.lattutop.com/products/journey-to-lanka-board-game",
    image: "/products/journey-to-lanka/board.jpg",
    cta: "Get the board game",
  };
  window.LATTU_GAMES = [
    { slug: "ramayana-trek", title: "Sri Ram's Journey to Lanka", icon: "🏹", status: "live",
      blurb: "Board game from Ayodhya to Lanka.", meta: "2–4 players · about 15 min", doll: ramayanaCombo, dolls: [ramayanaCombo, boardGame] },
    { slug: "hanuman-and-the-sun", title: "Hanuman and the Sun", icon: "🐒", status: "live",
      blurb: "Little Hanuman thinks the Sun is a mango.", meta: "Ages 3–6 · about 5 min", doll: ramayanaCombo },
  ];
})();
