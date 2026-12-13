/* Summerstrand Stays · iPhone picture cards + brand marks · njabulisto.
   Used by the website and by posters/cards.html, which exports the same pictures as files. */
(() => {
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="nj-g" x1="14" y1="50" x2="54" y2="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1fb8ab"/><stop offset="1" stop-color="#c4f25f"/></linearGradient>
    <linearGradient id="ss-g" x1="18" y1="36" x2="46" y2="12" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff5a3c"/><stop offset="1" stop-color="#ffc24a"/></linearGradient>
  </defs></svg>`;
  document.body.insertAdjacentHTML("afterbegin", DEFS);

  const njMark = `<svg class="mk" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="#0c0e18"/><path d="M17.5 46V18L46 46V18M38 26l8-8 8 8" fill="none" stroke="url(#nj-g)" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ssMark = `<svg class="mk" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="#0c0e18"/><circle class="mk-sun" cx="32" cy="24" r="11.5" fill="url(#ss-g)"/><path d="M12 41q5-5 10 0t10 0 10 0 10 0" fill="none" stroke="#2cc5b6" stroke-width="5" stroke-linecap="round"/><path d="M19 51q3.25-3.6 6.5 0t6.5 0 6.5 0 6.5 0" fill="none" stroke="#c4f25f" stroke-width="5" stroke-linecap="round"/></svg>`;
  const njLogo = `<span class="nj-logo">${njMark}<b>njabulisto<i>.</i></b></span>`;
  window.SS_BRAND = { njMark, ssMark, njLogo };

  const IMG = document.documentElement.dataset.img || "img/";
  const CARDS = [
    {
      file: "1-summer-rooms", theme: "coral", title: ["Summer", "Rooms"],
      sub: ["Your own furnished room,", "from R1,000 a week."],
      badge: ["From", "R1,000", "Per week"], float: ["🏠", "4 homes to choose from", "Summerstrand, Gqeberha"], pill: "Pay 50% now · rest by check-in",
      hero: "admiralty-23/01", name: ["Summerstrand", "Stays"], bar: ["Book direct", "No booking fees", "Call now"],
      tiles: [["admiralty-31/r03", "31 Admiralty", "R1,000 /week"], ["tilbury-4/r01", "4 Tilbury", "R1,000 /week"]],
      h: "Start here", p: "Four houses, one simple price. You get your own furnished room and share the kitchen, lounge and bathrooms.", link: ["#showcase", "See all four homes"],
    },
    {
      file: "2-garden-house", theme: "teal", title: ["Garden", "House"], home: "admiralty-23",
      sub: ["23 Admiralty Way.", "Big lawn, two kitchens."],
      badge: ["Only", "R3,500", "Per month"], float: ["🌳", "Big garden with trees", "Double-storey home"], pill: "Gated driveway & garage parking",
      hero: "admiralty-23/02", name: ["Garden", "House"], bar: ["23 Admiralty", "Summerstrand", "Call now"],
      tiles: [["admiralty-23/r02", "Bedroom", "Furnished"], ["admiralty-23/05", "Kitchen", "Shared"]],
      h: "23 Admiralty Way", p: "A double-storey home on a big lawn, with two kitchens, a bath and a separate shower. Park behind the gate.",
    },
    {
      file: "3-the-fireside", theme: "blue", title: ["The", "Fireside"], home: "admiralty-31",
      sub: ["31 Admiralty Way.", "Bright, modern, spacious."],
      badge: ["Only", "R3,500", "Per month"], float: ["🔥", "Lounge with a fireplace", "Relax after the beach"], pill: "Glass shower, bath & big fridge",
      hero: "admiralty-31/04", name: ["The", "Fireside"], bar: ["31 Admiralty", "Summerstrand", "Call now"],
      tiles: [["admiralty-31/r07", "Bedroom", "Furnished"], ["admiralty-31/09", "Kitchen", "Shared"]],
      h: "31 Admiralty Way", p: "The most modern of the four. A fireplace lounge, a sleek kitchen with a double-door fridge, and bright rooms, some with ceiling fans.",
    },
    {
      file: "4-the-palms", theme: "amber", title: ["The", "Palms"], home: "tilbury-4",
      sub: ["4 Tilbury Street.", "Calm rooms, TV lounge."],
      badge: ["Only", "R3,500", "Per month"], float: ["🧺", "Washing machine", "Gas hob and big fridge too"], pill: "Walled & gated",
      hero: "tilbury-4/01", name: ["The", "Palms"], bar: ["4 Tilbury", "Summerstrand", "Call now"],
      tiles: [["tilbury-4/r04", "Bedroom", "Desk & bar fridge"], ["tilbury-4/02", "TV lounge", "Shared"]],
      h: "4 Tilbury Street", p: "Behind palm trees and a secure wall. A TV lounge, a gas-hob kitchen and a washing machine. Some rooms have a desk and bar fridge.",
    },
    {
      file: "5-island-house", theme: "pink", title: ["Island", "House"], home: "bradley-6",
      sub: ["6 Bradley Street.", "Cook, chill, spread out."],
      badge: ["Only", "R3,500", "Per month"], float: ["🍳", "Huge island kitchen", "Gas hob and lots of counter"], pill: "Double garage & garden",
      hero: "bradley-6/01", name: ["Island", "House"], bar: ["6 Bradley", "Summerstrand", "Call now"],
      tiles: [["bradley-6/r02", "Bedroom", "Furnished"], ["bradley-6/02", "Kitchen", "Shared"]],
      h: "6 Bradley Street", p: "A roomy single-level home. The star is the big kitchen with a gas-hob island. There is also a TV room and laundry space.",
    },
    {
      file: "6-how-to-book", theme: "night", title: ["Book in", "3 Steps"],
      sub: ["Call or WhatsApp us:", "068 483 9679"],
      badge: ["Secure it", "50%", "Deposit"], float: ["🔑", "Get your keys", "Pay the rest by check-in"], pill: "Booking is free",
      hero: "tilbury-4/r01", name: ["Your room", "is waiting"], steps: [["1", "Pick your house", "Weekly or monthly"], ["2", "Pay 50% deposit", "R500 or R1,750"], ["3", "Move in", "Balance by check-in"]],
      h: "How to book", p: "Choose a house and call or WhatsApp us. Pay half to lock in your room, then pay the rest by check-in day and get your keys.", link: ["#book", "Book my room"],
    },
  ];

  const burst = (() => {
    const n = 24, pts = [];
    for (let i = 0; i < n * 2; i++) { const r = i % 2 ? 86 : 100, a = (i * Math.PI) / n; pts.push(`${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`); }
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="${pts.join(" ")}" fill="#c9f563"/><circle cx="100" cy="100" r="79" fill="none" stroke="#0c0e18" stroke-opacity=".28" stroke-width="1.2" stroke-dasharray="4 3"/></svg>`;
  })();
  const pic = (k, alt) => `<img src="${IMG}${k}${document.documentElement.dataset.img ? "" : "-s"}.jpg" alt="${alt}" loading="${document.documentElement.dataset.img ? "eager" : "lazy"}">`;

  const art = (c) => `
    <div class="pc ${c.theme}"><div class="pc-in">
      <i class="pc-ring r1"></i><i class="pc-ring r2"></i>
      <span class="pc-logo">${ssMark}<b>summerstrand<i>.</i></b></span>
      <span class="pc-by">${njMark}<b>njabulisto<i>.</i></b></span>
      <div class="pc-title">${c.title.join("<br>")}</div>
      <div class="pc-sub"><span>${c.sub[0]}</span><b>${c.sub[1]}</b></div>
      <div class="pc-badge">${burst}<div><small>${c.badge[0]}</small><b${c.badge[1].length < 4 ? ' class="short"' : ""}>${c.badge[1]}</b><small>${c.badge[2]}</small></div></div>
      <div class="pc-phone"><div class="pc-screen">
        <div class="pc-hero">${pic(c.hero, c.h)}<b${c.name.some((n) => n.length > 11) ? ' class="long"' : ""}>${c.name.join("<br>")}</b></div>
        ${c.steps
          ? `<div class="pc-steps">${c.steps.map((s) => `<div><i>${s[0]}</i><span><b>${s[1]}</b><small>${s[2]}</small></span></div>`).join("")}</div>`
          : `<div class="pc-bar"><span><b>${c.bar[0]}</b><small>${c.bar[1]}</small></span><em>${c.bar[2]}</em></div>
             <div class="pc-tiles">${c.tiles.map((t) => `<div>${pic(t[0], `${t[1]}, ${c.h}`)}<b>${t[1]}</b><small>${t[2]}</small></div>`).join("")}</div>`}
        <div class="pc-tel">068 483 9679</div>
      </div><i class="pc-island"></i></div>
      <div class="pc-float"><i>${c.float[0]}</i><span><b>${c.float[1]}</b><small>${c.float[2]}</small></span></div>
      <div class="pc-pill"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#c9f563"/><path d="M11.5 18.5l4.5 4.5 8.500-9" fill="none" stroke="#0c0e18" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${c.pill}</div>
    </div></div>`;
  window.SS_CARDS = { CARDS, art };

  const grid = document.getElementById("pic-grid");
  if (grid) grid.innerHTML = CARDS.map((c) => `
    <article class="pic reveal-up">
      ${art(c)}
      <h3>${c.h}</h3>
      <p>${c.p}</p>
      ${c.home ? `<a href="#rooms" data-room-jump="${c.home}">See the rooms →</a>` : `<a href="${c.link[0]}">${c.link[1]} →</a>`}
    </article>`).join("");
  document.querySelectorAll("[data-nj-logo]").forEach((el) => { el.innerHTML = njLogo; });
})();
