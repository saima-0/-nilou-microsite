// ===== Pieces data =====
// cats: cactus, mini, orchid, occasion. Prices marked P(...) are PLACEHOLDERS.
const P = n => n;
const allPieces = [
  // Cactus & succulents
  { name: "Bunny Ear Cactus Garden", img: "bunny-ear-cactus-garden", cats: ["cactus","mini","occasion"], occasion: "Easter", price: P(140), badge: "New", desc: "A little world of bunny ear cacti with tiny daisies and bunnies.", made: ["Bunny ear cacti (opuntia)", "Moss and mini daisies", "Black gravel", "Textured celadon bowl", "Bunny figurines"] },
  { name: "Barrel Cactus Garden", img: "barrel-cactus-white-pebbles", cats: ["cactus","mini"], price: P(95), desc: "A golden barrel cactus surrounded by rosettes and moss.", made: ["Golden barrel cactus", "Sempervivum rosettes", "Air plant", "Reindeer moss", "White pebbles"] },
  { name: "Desert Dish Garden", img: "desert-dish-garden", cats: ["cactus","mini"], price: P(110), desc: "A calm, sandy desert scene in a glazed ceramic dish.", made: ["Moon cactus and haworthia", "Echeveria rosettes", "Golden sand and stones", "Woven rattan ball"] },
  { name: "Echeveria & Christmas Cactus", img: "echeveria-christmas-cactus", cats: ["cactus","occasion"], occasion: "Holidays", price: P(85), desc: "A giant echeveria crowned with a blooming Christmas cactus.", made: ["Large echeveria", "Christmas cactus in bloom", "White pebbles", "Ceramic dish"] },
  { name: "Little Lamb Garden", img: "cactus-lamb-garden", cats: ["cactus","mini"], price: P(120), desc: "A playful cactus garden full of texture and colour.", made: ["Red moon cactus and snake plant", "Air plants and moss", "River stones", "Lamb figurine"] },
  { name: "White Orchids & Moon Cactus", img: "white-orchids-moon-cactus", cats: ["cactus","orchid"], price: P(180), desc: "Elegant white orchids grounded with a bright moon cactus.", made: ["White phalaenopsis orchids", "Yellow moon cactus", "Spanish moss", "Driftwood"] },
  { name: "Zebra Haworthia", img: "zebra-haworthia", cats: ["cactus"], price: P(25), desc: "Striped little succulents that thrive with almost no care.", made: ["Zebra haworthia", "Gritty soil", "White bowl"] },
  // Miniature living gardens
  { name: "Lovely Garden", img: "lovely-garden-urn", cats: ["mini","cactus"], price: 250, badge: "Signature", desc: "A whole storybook garden in a classic stone urn.", made: ["Succulents and a small cactus", "Moss and flowering sedum", "Bird bath and gardener figurines"] },
  { name: "Glass Globe Terrarium", img: "glass-globe-terrarium", cats: ["mini","cactus"], price: P(95), desc: "A little green world inside a glass globe.", made: ["Jade and mixed succulents", "Pebbles and white stones", "Tiny figurines"] },
  { name: "Swan Garden", img: "swan-succulent-garden", cats: ["mini","cactus"], price: P(130), desc: "Rosette succulents around a quiet pond of white pebbles.", made: ["Sempervivum rosettes", "Moon cactus", "White and black pebbles", "Swan figurine"] },
  { name: "Alocasia Garden", img: "alocasia-violet-garden", cats: ["mini"], price: P(120), desc: "Bold leaves, violets and peppers in a glossy black bowl.", made: ["Alocasia", "African violets", "Ornamental peppers", "Cholla wood and a red bird"] },
  { name: "Autumn Gourd Garden", img: "autumn-gourd-garden", cats: ["mini","occasion"], occasion: "Fall", price: P(110), badge: "Seasonal", desc: "A harvest garden of begonias, croton and gourds.", made: ["Begonias and croton", "African violets", "Decorative gourds", "Pine and textured bowl"] },
  { name: "Spring Hen Garden", img: "spring-hen-garden", cats: ["mini","occasion"], occasion: "Easter", price: P(95), badge: "Seasonal", desc: "Azaleas and hyacinths around a ceramic hen.", made: ["Azaleas", "Hyacinths and daffodils", "Moss", "Ceramic hen"] },
  { name: "Golden Orchid Garden", img: "golden-orchid-bird-garden", cats: ["mini","orchid"], price: P(190), desc: "Yellow and pink orchids rising above a mossy woodland floor.", made: ["Mini phalaenopsis orchids", "Fern and moss", "Driftwood", "Red bird figurine", "Glass bowl"] },
  { name: "Easter Bunny Terrarium", img: "easter-cactus-terrarium", cats: ["mini","cactus","occasion"], occasion: "Easter", price: P(75), desc: "A cactus terrarium with a bunny and carrot.", made: ["Flowering cacti", "Air plant", "Pebbles and moss", "Bunny figurine"] },
  { name: "Holiday Basket", img: "holiday-basket", cats: ["mini","occasion"], occasion: "Holidays", price: P(120), badge: "Seasonal", desc: "Living plants that last well past the holidays.", made: ["Lemon cypress and kalanchoe", "Trailing pilea", "Lantern with LED candle", "Tartan ribbon"] },
  // Orchids
  { name: "Grand Orchid Bowl", img: "grand-orchid-bowl", cats: ["orchid"], price: P(260), badge: "Signature", desc: "A dramatic cascade of magenta, pink and white orchids.", made: ["Phalaenopsis in three colours", "Succulents and moss", "Driftwood", "Bird figurines", "Textured white bowl"] },
  { name: "Classic Driftwood Orchid", img: "classic-driftwood-orchid", cats: ["orchid"], price: P(95), desc: "A timeless white orchid with a sculptural driftwood accent.", made: ["White phalaenopsis", "Driftwood", "Moss and pinecones", "White ribbed pot"] },
  { name: "Orchid Pair", img: "orchid-pair-white-pot", cats: ["orchid"], price: P(150), desc: "Magenta and lime orchids with fresh greenery.", made: ["Phalaenopsis orchids", "Myrtle greenery", "Moss", "White ceramic pot"] },
  { name: "Orchids in Silver", img: "orchids-silver-bowl", cats: ["orchid"], price: P(170), desc: "A soft mix of orchid colours in a brushed silver bowl.", made: ["Mini phalaenopsis orchids", "Curly willow", "Moss and stones", "Silver bowl"] },
  { name: "White Orchids, Stone Bowl", img: "white-orchids-stone-bowl", cats: ["orchid"], price: P(160), desc: "Calm white orchids with violets at their feet.", made: ["White phalaenopsis", "African violets", "Red dogwood stems", "Stone bowl"] },
  { name: "White Orchid Globe", img: "white-orchid-globe", cats: ["orchid","bouquet","occasion"], occasion: "Wedding / Event", price: P(240), desc: "A full globe of white orchids on a silver urn.", made: ["White phalaenopsis", "Curly willow", "Silver urn"] },
  { name: "Lovely Grace", img: "lovely-grace", lowres: true, cats: ["orchid","mini"], price: 80, desc: "Orchids and an air plant in a glass terrarium.", made: ["Pink cymbidium orchids", "Air plant", "Reindeer moss", "Pink gravel"] },
  { name: "Orchid Succulent Garden", img: "orchid-succulent-garden", cats: ["orchid","mini"], price: P(140), desc: "Purple orchids rising above a bed of succulents.", made: ["Phalaenopsis orchids", "Haworthia and sempervivum", "Granite stone", "Glass bowl"] },
  { name: "Berry Orchid Teacup", img: "berry-orchid-teacup", cats: ["orchid","occasion"], occasion: "Mother's Day", price: P(60), desc: "Orchids, berries and wax flower in a classic teacup.", made: ["Dendrobium orchids", "Brunia and hypericum", "Wax flower", "Teacup and saucer"] },
  // Bouquets & centrepieces
  { name: "Pink Rose Tiered Vase", img: "pink-rose-tiered-vase", cats: ["bouquet"], price: P(150), desc: "Two tiers of pink roses suspended inside a tall glass vase.", made: ["Garden and spray roses", "Lisianthus", "Calla lilies", "Orchid", "Tall glass cylinder"] },
  { name: "Blue Hydrangea Celebration", img: "blue-hydrangea-celebration", cats: ["bouquet","occasion"], occasion: "Celebration", price: P(130), desc: "Cool blues and greens made for a baby shower table.", made: ["Blue hydrangea", "Green carnations", "Agapanthus and lavender", "White orchids"] },
  { name: "Fireside Nest", img: "fireside-rose-lily-nest", cats: ["bouquet"], price: P(110), desc: "Roses, lilies and orchids in a soft sisal nest.", made: ["Red and white roses", "Lilies and cymbidium", "Baby's breath", "Sisal nest"] },
  { name: "Gorgeous Bouquet", img: "gorgeous-bouquet", lowres: true, cats: ["bouquet","orchid"], price: 100, desc: "Roses and orchids in a leaf-lined bowl.", made: ["Cymbidium orchids and roses", "Wax flower and brunia", "Leaf lining", "Ceramic bowl"] },
  { name: "Rose & Orchid Bowl", img: "rose-orchid-bowl", cats: ["bouquet","orchid","occasion"], occasion: "Anniversary", price: P(120), desc: "Deep red roses meet blush cymbidium orchids.", made: ["Red roses", "Cymbidium orchids", "Baby's breath", "White bowl"] },
  { name: "Red Rose Shell", img: "red-rose-shell", cats: ["bouquet","occasion"], occasion: "Mother's Day", price: P(90), desc: "A tight dome of red roses in a pearly shell vase.", made: ["Red roses", "Ceramic shell vase"] },
  { name: "Lovely Ava", img: "lovely-ava", lowres: true, cats: ["bouquet","occasion"], occasion: "Birthday", price: 100, desc: "A bright, garden-style basket.", made: ["Orange roses", "Liatris and wax flower", "Greenery", "Wicker tray basket"] },
  { name: "Lovely Noora", img: "lovely-noora", lowres: true, cats: ["bouquet","occasion"], occasion: "Thank You", price: 80, desc: "Lilies and seasonal blooms in a woven tote.", made: ["White lilies", "Seasonal blooms", "Woven seagrass basket"] },
  // Occasions
  { name: "Lovely Amy", img: "lovely-amy", cats: ["occasion","bouquet"], occasion: "Valentine's", price: 70, desc: "Pink roses and chocolates in a round wicker basket.", made: ["Pink roses", "Baby's breath and wax flower", "Chocolates", "Wicker basket"] },
  { name: "Valentine Orchid Box", img: "valentine-orchid-box", lowres: true, cats: ["occasion","bouquet","orchid"], occasion: "Valentine's", price: P(95), desc: "Orchids and blooms tucked into a keepsake box.", made: ["Cymbidium orchids", "Roses and berries", "Straw nest", "Gift box"] },
  { name: "Valentine Rose Wrap", img: "valentine-rose-wrap", lowres: true, cats: ["occasion","bouquet"], occasion: "Valentine's", price: P(85), desc: "Spray roses and wax flower in a woven wrap.", made: ["Red spray roses", "Wax flower", "Moss", "Woven wrap"] },
  { name: "Teddy & Bouquet", img: "valentine-teddy-bouquet", lowres: true, cats: ["occasion","bouquet"], occasion: "Valentine's", price: P(90), desc: "A teddy bear holding a bouquet of blooms and chocolates.", made: ["Gerberas and baby's breath", "Chocolates", "Teddy bear"] },
  { name: "Spring Primrose", img: "easter-primrose-garden", cats: ["occasion"], occasion: "Easter", price: P(65), desc: "Primroses in a ceramic urn with porcelain bunnies.", made: ["Red and white primroses", "Spanish moss", "Ceramic urn", "Porcelain bunnies"] },
];

// Bouquets & centrepieces removed: drop that category and its bouquet-only pieces
const pieces = allPieces
  .filter(p => p.img !== "gorgeous-bouquet")
  .map(p => ({ ...p, cats: p.cats.filter(c => c !== "bouquet") }))
  .filter(p => p.cats.length);
const byName = n => pieces.find(p => p.name === n);
const $ = id => document.getElementById(id);

// ===== Categories =====
// photos: the two pieces shown for each category. To use your Figma cut-outs, add
// e.g. png: "images/cacti-1.png" to a photo and it will float without the soft fade.
const categories = [
  { key: "cactus", name: "Cacti", note: "Hardy, sculptural and nearly care-free little desert scenes.", photos: [{ piece: "Barrel Cactus Garden" }, { piece: "Bunny Ear Cactus Garden" }] },
  { key: "mini", name: "Miniature Gardens", note: "Whole tiny worlds with moss, stones and figures. A gift that keeps growing.", photos: [{ piece: "Lovely Garden" }, { piece: "Glass Globe Terrarium" }] },
  { key: "orchid", name: "Orchids", note: "Elegant orchids with moss, driftwood and succulents that bloom for weeks.", photos: [{ piece: "Grand Orchid Bowl" }, { piece: "White Orchid Globe" }] },
  { key: "occasion", name: "Occasions", note: "Holidays, Valentine's, Easter, Mother's Day and every moment worth marking.", photos: [{ piece: "Holiday Basket" }, { piece: "Lovely Amy" }] }
];
const catByKey = Object.fromEntries(categories.map(c => [c.key, c]));
const label = p => p.occasion || catByKey[p.cats[0]].name;
const count = key => pieces.filter(p => p.cats.includes(key)).length;

// ===== Scroll fade in AND fade out =====
const io = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting)),
  { threshold: 0.18, rootMargin: "-6% 0px -6% 0px" });
const watch = root => root.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ===== 3D Creations globe (360° drag on both axes) =====
const globe = $("globe"), stage = $("stage");
let tiles = [];
function buildGlobe() {
  const W = stage.clientWidth, small = W < 700;
  const R = Math.min(300, W * 0.36);
  const rings = [[-80, 3], [-54, 8], [-27, 11], [0, 13], [27, 11], [54, 8], [80, 3]];
  globe.innerHTML = ""; tiles = [];
  let k = 0;
  rings.forEach(([lat, n]) => {
    if (small) n = Math.max(2, Math.round(n * 0.75));
    for (let i = 0; i < n; i++) {
      const p = pieces[k++ % pieces.length];
      const lon = (360 / n) * i + (lat === 0 ? 0 : lat / 3);
      const b = document.createElement("button");
      b.className = "tile"; b.dataset.i = pieces.indexOf(p); b.setAttribute("aria-label", p.name);
      b.style.transform = `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(${R}px)`;
      b.innerHTML = `<img src="images/${p.img}.jpg" alt="" loading="lazy" draggable="false">`;
      globe.appendChild(b); tiles.push({ el: b, lon, lat });
    }
  });
  // two orbit rings that spin with the globe for depth
  [[90, 0, 1.22], [90, 60, 1.32]].forEach(([ax, ay, s]) => {
    const o = document.createElement("div");
    o.className = "orbit";
    const d = R * 2 * s;
    o.style.cssText = `width:${d}px;height:${d}px;margin:${-d / 2}px 0 0 ${-d / 2}px;transform:rotateY(${ay}deg) rotateX(${ax}deg)`;
    globe.appendChild(o);
  });
}
let rx = -12, ry = 0, vx = 0, vy = 0.15, dragging = false, moved = 0, lastX = 0, lastY = 0;
const rad = d => d * Math.PI / 180;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function tick() {
  if (!dragging) {
    ry += reduce ? 0 : vy; rx += vx;
    vy += (0.15 - vy) * 0.02; vx *= 0.95;   // ease back to a gentle auto-spin
  }
  globe.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  // depth shading: tiles facing away get smaller, dimmer and blurrier
  for (const t of tiles) {
    const phi = rad(t.lon + ry), la = rad(t.lat), ax = rad(rx);
    const z = -Math.sin(la) * Math.sin(ax) + Math.cos(la) * Math.cos(phi) * Math.cos(ax); // -1 back … 1 front
    const f = (z + 1) / 2;
    t.el.style.opacity = (0.18 + 0.82 * f * f).toFixed(2);
    t.el.style.filter = `brightness(${(0.65 + 0.4 * f).toFixed(2)}) blur(${((1 - f) * 1.6).toFixed(1)}px)`;
    t.el.style.pointerEvents = z > 0.1 ? "auto" : "none";
  }
  requestAnimationFrame(tick);
}
stage.addEventListener("pointerdown", e => {
  dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
  stage.classList.add("dragging"); stage.setPointerCapture(e.pointerId);
});
stage.addEventListener("pointermove", e => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  moved += Math.abs(dx) + Math.abs(dy);
  ry += dx * 0.4; rx -= dy * 0.4;           // no limits: full 360° both ways
  vy = dx * 0.4; vx = -dy * 0.4;
  lastX = e.clientX; lastY = e.clientY;
});
stage.addEventListener("pointerup", e => {
  dragging = false; stage.classList.remove("dragging");
  if (moved < 6) {
    const t = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.classList?.contains("tile"));
    if (t) openPiece(pieces[t.dataset.i]);
  }
});
stage.addEventListener("pointercancel", () => { dragging = false; stage.classList.remove("dragging"); });
buildGlobe(); tick();
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(buildGlobe, 200); });

// ===== Explore categories: two per spread, popping from left and right =====
function catBlock(c, side) {
  const figs = c.photos.map((ph, i) => {
    const p = byName(ph.piece);
    return `<figure class="cut c${i + 1} ${ph.png ? "png" : ""}">
      <img src="${ph.png || `images/${p.img}.jpg`}" alt="${p.name}">
      <figcaption><span>${p.name} · from $${p.price}</span></figcaption></figure>`;
  }).join("");
  return `<article class="cat-block reveal ${side === "left" ? "from-left" : "from-right right"}" data-cat="${c.key}" tabindex="0">
    <div class="cat-photos">${figs}</div>
    <h3 class="cat-name">“${c.name}”</h3>
    <p class="cat-note">${c.note}</p>
    <button class="cat-open" data-cat="${c.key}">Explore ${count(c.key)} pieces →</button>
  </article>`;
}
$("spreads").innerHTML = [0, 2].map(i =>
  `<div class="spread">${catBlock(categories[i], "left")}${catBlock(categories[i + 1], "right")}</div>`).join("");
$("browse-list").innerHTML = categories.map(c =>
  `<li><button data-cat="${c.key}">${c.name} <small>${count(c.key)} pieces →</small></button></li>`).join("");
document.querySelectorAll(".cat-block, .browse-list button").forEach(b => {
  b.addEventListener("click", () => openCat(b.dataset.cat));
  b.addEventListener("keydown", e => { if (e.key === "Enter") openCat(b.dataset.cat); });
});

// ===== Anatomy of an arrangement (hover breakdown) =====
// x / y = position on the photo in %. side = which side the label opens.
// SAMPLE notes: confirm the details with Azadeh.
const anatomy = [
  { piece: "Grand Orchid Bowl", spots: [
    { x: 45, y: 9, side: "right", t: "Magenta orchids", d: "Tall stems give height and a bold crown of colour." },
    { x: 8, y: 31, side: "left", t: "Curly willow", d: "Thin branches add movement and a wild, natural line." },
    { x: 36, y: 31, side: "left", t: "Pink orchids", d: "A softer middle layer between the bright top and white base." },
    { x: 58, y: 46, side: "right", t: "White orchids", d: "Bright whites up front draw the eye in." },
    { x: 30, y: 72, side: "left", t: "Moss & succulents", d: "Cover the soil for a finished, garden-like base." },
    { x: 55, y: 88, side: "right", t: "Textured white bowl", d: "A heavy bowl keeps tall orchids steady and lets colour shine." } ] },
  { piece: "Holiday Basket", spots: [
    { x: 40, y: 22, side: "left", t: "Lemon cypress", d: "A living mini tree that smells fresh and lasts for months." },
    { x: 88, y: 26, side: "left", t: "White kalanchoe", d: "Small winter blooms that brighten the green." },
    { x: 60, y: 47, side: "right", t: "Wooden moose", d: "A playful pick that makes it feel festive." },
    { x: 25, y: 62, side: "left", t: "Lantern & LED candle", d: "A warm, safe glow for holiday evenings." },
    { x: 55, y: 77, side: "right", t: "Trailing pilea", d: "Spills over the edge for a soft, natural shape." },
    { x: 30, y: 89, side: "left", t: "Wicker basket", d: "Rustic, light and easy to reuse." } ] },
  { piece: "Lovely Garden", spots: [
    { x: 55, y: 22, side: "right", t: "Zebra haworthia", d: "Spiky stripes create a tall focal point." },
    { x: 23, y: 36, side: "left", t: "Flowering accents", d: "Tiny purple blooms add a pop of colour." },
    { x: 41, y: 51, side: "left", t: "Bird bath", d: "Miniature props turn the planter into a story." },
    { x: 74, y: 50, side: "right", t: "Gardener figurine", d: "The little character who 'tends' the garden." },
    { x: 36, y: 72, side: "left", t: "Moss lawn", d: "A soft green ground that ties everything together." },
    { x: 55, y: 90, side: "right", t: "Stone urn", d: "A classic carved urn, like a garden statue." } ] },
  { piece: "Bunny Ear Cactus Garden", spots: [
    { x: 55, y: 36, side: "right", t: "Bunny ear cacti", d: "Fuzzy pads that look soft but need almost no care." },
    { x: 32, y: 53, side: "left", t: "Mini daisies", d: "Tiny pops of pink and white." },
    { x: 55, y: 53, side: "right", t: "Bunny figurines", d: "A sweet touch for Easter." },
    { x: 84, y: 52, side: "left", t: "Black gravel", d: "Makes the green stand out and helps drainage." },
    { x: 42, y: 70, side: "left", t: "Celadon bowl", d: "Glossy pebble texture that echoes the stones." } ] }
];
let ana = 0;
function renderAna(dir = 1) {
  const a = anatomy[ana], p = byName(a.piece);
  $("ana-stage").innerHTML = `<figure class="ana-fig ${dir < 0 ? "left" : ""}">
    <img src="images/${p.img}.jpg" alt="${p.name}">
    ${a.spots.map(s => `<button class="spot" style="left:${s.x}%;top:${s.y}%" data-side="${s.side}" aria-label="${s.t}">
      <span class="dot"></span><span class="spot-label"><b>${s.t}</b>${s.d}</span></button>`).join("")}
  </figure>`;
  $("ana-name").textContent = p.name;
  $("ana-dots").innerHTML = anatomy.map((_, i) => `<button class="${i === ana ? "active" : ""}" data-i="${i}" aria-label="Arrangement ${i + 1}"></button>`).join("");
}
$("ana-prev").onclick = () => { ana = (ana - 1 + anatomy.length) % anatomy.length; renderAna(-1); };
$("ana-next").onclick = () => { ana = (ana + 1) % anatomy.length; renderAna(1); };
$("ana-dots").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { const d = +b.dataset.i > ana ? 1 : -1; ana = +b.dataset.i; renderAna(d); } });
$("ana-stage").addEventListener("click", e => {          // tap support for phones
  const s = e.target.closest(".spot");
  document.querySelectorAll(".spot").forEach(x => x.classList.toggle("on", x === s && !x.classList.contains("on")));
});
renderAna();

// ===== Full-screen category page =====
const catpage = $("catpage"), price = $("price");
let currentCat = "cactus";
$("cp-tabs").innerHTML = categories.map(c => `<button class="cp-tab" data-tab="${c.key}">${c.name}</button>`).join("");
$("cp-tabs").addEventListener("click", e => { const t = e.target.closest(".cp-tab"); if (t) { currentCat = t.dataset.tab; renderCat(); } });
price.addEventListener("input", renderCat);
function openCat(key) {
  currentCat = key; price.value = 270;
  catpage.classList.add("open"); catpage.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock"); catpage.scrollTop = 0;
  renderCat(); setTimeout(() => $("cp-back").focus(), 300);
}
function closeCat() {
  catpage.classList.remove("open"); catpage.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
}
$("cp-back").onclick = closeCat;
function renderCat() {
  const c = catByKey[currentCat], max = +price.value;
  document.querySelectorAll(".cp-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === currentCat));
  $("cp-title").textContent = c.name;
  $("cp-intro").textContent = c.note;
  $("price-out").textContent = max >= 270 ? "Any" : `$${max}`;
  const list = pieces.filter(p => p.cats.includes(currentCat) && p.price <= max);
  $("cp-grid").innerHTML = list.map((p, i) => `
    <button class="piece" data-i="${pieces.indexOf(p)}" style="animation-delay:${Math.min(i, 12) * 45}ms">
      <div class="piece-img"><img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <span class="num">${String(i + 1).padStart(2, "0")} — ${p.occasion || c.name}</span>
      <h3>${p.name}</h3>
      <span class="price">from $${p.price}</span>
    </button>`).join("");
  $("empty").hidden = list.length > 0;
}
$("cp-grid").addEventListener("click", e => { const b = e.target.closest(".piece"); if (b) openPiece(pieces[b.dataset.i]); });
document.querySelector(".to-brief").addEventListener("click", closeCat);

// ===== Seasonal (with Best Pick sticker) =====
const seasons = [
  { months: [10, 11, 0, 1], name: "Winter", line: "Holiday pieces and living plants that last all winter.", picks: ["Holiday Basket", "Echeveria & Christmas Cactus", "White Orchid Globe", "Lovely Amy"] },
  { months: [2, 3, 4], name: "Spring", line: "Easter gardens, Mother's Day pieces and fresh orchids.", picks: ["Bunny Ear Cactus Garden", "Spring Hen Garden", "Berry Orchid Teacup", "Red Rose Shell"] },
  { months: [5, 6, 7], name: "Summer", line: "Low-care succulents and cacti that love the sun.", picks: ["Barrel Cactus Garden", "Swan Garden", "Glass Globe Terrarium", "Golden Orchid Garden"] },
  { months: [8, 9], name: "Fall", line: "Harvest colours and warm living gardens.", picks: ["Autumn Gourd Garden", "Alocasia Garden", "Grand Orchid Bowl", "Desert Dish Garden"] }
];
const season = seasons.find(s => s.months.includes(new Date().getMonth()));
$("season-name").textContent = season.name;
$("season-line").textContent = season.line;
$("season-grid").innerHTML = season.picks.map(byName).filter(Boolean).map((p, i) => `
  <button class="season-card" data-i="${pieces.indexOf(p)}">
    ${i === 0 ? `<span class="sticker">Best<br>Pick</span>` : ""}
    <img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy">
    <b>${p.name}</b><span>from $${p.price}</span>
  </button>`).join("");
$("season-grid").addEventListener("click", e => { const b = e.target.closest(".season-card"); if (b) openPiece(pieces[b.dataset.i]); });

// ===== Piece detail =====
const modal = $("modal");
let current = null;
function openPiece(p) {
  current = p;
  $("m-img").src = `images/${p.img}.jpg`; $("m-img").alt = p.name;
  $("m-cat").textContent = label(p);
  $("m-name").textContent = p.name;
  $("m-price").textContent = `Similar pieces from $${p.price}`;
  $("m-desc").textContent = p.desc;
  $("m-list").innerHTML = p.made.map(x => `<li>${x}</li>`).join("");
  modal.hidden = false; $("close").focus();
}
const closeModal = () => (modal.hidden = true);
$("close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!modal.hidden) closeModal(); else if (catpage.classList.contains("open")) closeCat();
});

// ===== Creative brief =====
const form = $("brief-form");
const steps = [...document.querySelectorAll(".step")];
const stepLabels = [...document.querySelectorAll("#stepper li")];
const back = $("back"), next = $("next"), err = $("error");
const budget = $("budget"), budgetOut = $("budget-out");
let step = 0, inspiration = null;
budget.addEventListener("input", () => (budgetOut.textContent = `$${budget.value}`));
const minDate = new Date(); minDate.setDate(minDate.getDate() + 2);
$("date").min = minDate.toISOString().slice(0, 10);
form.addEventListener("change", e => { if (e.target.name === "method") $("address-field").hidden = e.target.value === "Pickup"; });
const val = n => form.elements[n]?.value?.trim() || "";
const checked = n => form.querySelector(`[name=${n}]:checked`)?.value;
function show(n) {
  step = n;
  steps.forEach((s, i) => s.classList.toggle("active", i === n));
  stepLabels.forEach((l, i) => { l.classList.toggle("active", i === n); l.classList.toggle("done", i < n); });
  back.hidden = n === 0; next.textContent = n === 3 ? "Send request" : "Next"; err.hidden = true;
  if (n === 3) buildReview();
}
function validate() {
  const msg = [
    () => checked("occasion") ? "" : "Please choose an occasion.",
    () => val("rname") ? "" : "Please add the recipient's name.",
    () => !val("date") ? "Please pick a date." :
      checked("method") === "Delivery" && !val("address") ? "Please add a delivery address." :
      !val("yname") || !val("ycontact") ? "Please add your name and contact." : "",
    () => ""
  ][step]();
  err.textContent = msg; err.hidden = !msg; return !msg;
}
function buildReview() {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const colours = [...form.querySelectorAll("[name=colours]:checked")].map(c => c.value).join(", ") || "Azadeh's choice";
  const m = checked("method");
  const rows = [
    ["Occasion", checked("occasion")], ["Budget", `$${budget.value}`],
    inspiration && ["Inspired by", inspiration.name],
    ["For", val("rname") + (val("relation") ? ` (${val("relation")})` : "")],
    ["Colours", colours], val("about") && ["About them", val("about")],
    ["Delivery", `${m} on ${val("date")}${m === "Delivery" ? ` to ${val("address")}` : ""}`],
    val("message") && ["Card message", `"${val("message")}"`],
    ["Your contact", `${val("yname")} · ${val("ycontact")}`]
  ].filter(Boolean);
  $("review").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
}
next.onclick = () => {
  if (!validate()) return;
  if (step < 3) return show(step + 1);
  form.hidden = true; $("stepper").hidden = true; $("confirm").hidden = false;
};
back.onclick = () => show(step - 1);
$("restart").onclick = () => {
  form.reset(); setInspiration(null); budgetOut.textContent = "$100"; $("address-field").hidden = false;
  form.hidden = false; $("stepper").hidden = false; $("confirm").hidden = true; show(0);
};
function setInspiration(p) {
  inspiration = p; $("inspo").hidden = !p;
  if (!p) return;
  $("inspo-img").src = `images/${p.img}.jpg`; $("inspo-name").textContent = p.name;
  budget.value = Math.max(60, p.price); budgetOut.textContent = `$${budget.value}`;
  const occ = p.occasion && [...form.querySelectorAll("[name=occasion]")].find(r => p.occasion.includes(r.value));
  if (occ) occ.checked = true;
}
$("inspo-clear").onclick = () => setInspiration(null);
$("m-inspo").onclick = () => {
  setInspiration(current); closeModal(); closeCat(); show(0);
  setTimeout(() => $("vision").scrollIntoView({ behavior: "smooth" }), 350);
};

watch(document);
