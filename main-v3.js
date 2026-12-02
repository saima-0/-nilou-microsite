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

// ===== Categories + their arrangement breakdowns (shown in the studio) =====
// x / y = dot position on the photo in %. SAMPLE notes: confirm with Azadeh.
const categories = [
  { key: "cactus", name: "Cacti", note: "Hardy, sculptural and nearly care-free little desert scenes.", piece: "Bunny Ear Cactus Garden", parts: [
    { x: 55, y: 36, t: "Bunny ear cacti", d: "Fuzzy pads that look soft but need almost no care." },
    { x: 32, y: 53, t: "Bunnies & mini daisies", d: "A sweet storytelling touch with tiny pops of pink." },
    { x: 84, y: 52, t: "Black gravel", d: "Makes the green stand out and helps drainage." },
    { x: 42, y: 70, t: "Celadon bowl", d: "Glossy pebble texture that echoes the stones." } ] },
  { key: "mini", name: "Miniature Gardens", note: "Whole tiny worlds with moss, stones and figures. A gift that keeps growing.", piece: "Lovely Garden", parts: [
    { x: 55, y: 22, t: "Zebra haworthia", d: "Spiky stripes create a tall focal point." },
    { x: 41, y: 51, t: "Bird bath", d: "Miniature props turn the planter into a story." },
    { x: 74, y: 50, t: "Gardener figurine", d: "The little character who 'tends' the garden." },
    { x: 36, y: 72, t: "Moss lawn", d: "A soft green ground that ties it together." },
    { x: 55, y: 90, t: "Stone urn", d: "A classic carved urn, like a garden statue." } ] },
  { key: "orchid", name: "Orchids", note: "Elegant orchids with moss, driftwood and succulents that bloom for weeks.", piece: "Grand Orchid Bowl", parts: [
    { x: 45, y: 9, t: "Magenta orchids", d: "Tall stems give height and a bold crown of colour." },
    { x: 36, y: 31, t: "Pink orchids", d: "A softer middle layer of colour." },
    { x: 58, y: 46, t: "White orchids", d: "Bright whites up front draw the eye in." },
    { x: 30, y: 72, t: "Moss & succulents", d: "Cover the soil for a finished base." },
    { x: 55, y: 88, t: "Textured bowl", d: "Heavy enough to keep tall stems steady." } ] },
  { key: "occasion", name: "Occasions", note: "Holidays, Valentine's, Easter, Mother's Day and every moment worth marking.", piece: "Holiday Basket", parts: [
    { x: 40, y: 22, t: "Lemon cypress", d: "A living mini tree that lasts for months." },
    { x: 88, y: 26, t: "White kalanchoe", d: "Small winter blooms that brighten the green." },
    { x: 60, y: 47, t: "Wooden moose", d: "A playful pick that makes it festive." },
    { x: 25, y: 62, t: "Lantern & LED candle", d: "A warm, safe holiday glow." },
    { x: 30, y: 89, t: "Wicker basket", d: "Rustic, light and easy to reuse." } ] }
];
const catByKey = Object.fromEntries(categories.map(c => [c.key, c]));
const label = p => p.occasion || catByKey[p.cats[0]].name;
const count = key => pieces.filter(p => p.cats.includes(key)).length;

// ===== Scroll fade in AND fade out =====
const io = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting)),
  { threshold: 0.15, rootMargin: "-5% 0px -5% 0px" });

// ===== Seasons: flowers in bloom (notebook + strip) =====
// SAMPLE meanings and seasons: confirm with Azadeh.
const seasons = [
  { months: [10, 11, 0, 1], name: "winter", flowers: [
    { f: "Orchid", latin: "Phalaenopsis", meaning: "Love, beauty and quiet strength.", when: "Blooms all winter indoors", piece: "Grand Orchid Bowl" },
    { f: "Christmas Cactus", latin: "Schlumbergera", meaning: "Joy and warmth. It flowers when the days are shortest.", when: "November – January", piece: "Echeveria & Christmas Cactus" },
    { f: "Rose", latin: "Rosa", meaning: "Pink says thank you; red says I love you.", when: "All season, peak for Valentine's", piece: "Lovely Amy" },
    { f: "Kalanchoe", latin: "Kalanchoe blossfeldiana", meaning: "Lasting affection and good luck for the new year.", when: "December – March", piece: "Holiday Basket" } ] },
  { months: [2, 3, 4], name: "spring", flowers: [
    { f: "Primrose", latin: "Primula", meaning: "Young love and new beginnings.", when: "March – May", piece: "Spring Primrose" },
    { f: "Azalea", latin: "Rhododendron", meaning: "Take care of yourself, for me.", when: "April – May", piece: "Spring Hen Garden" },
    { f: "Daisy", latin: "Bellis", meaning: "Innocence and fresh starts.", when: "Spring", piece: "Bunny Ear Cactus Garden" },
    { f: "Orchid", latin: "Dendrobium", meaning: "Refinement and thoughtfulness.", when: "Spring", piece: "Berry Orchid Teacup" } ] },
  { months: [5, 6, 7], name: "summer", flowers: [
    { f: "Cactus Flower", latin: "Cactaceae", meaning: "Endurance and warmth.", when: "June – August", piece: "Barrel Cactus Garden" },
    { f: "Echeveria", latin: "Echeveria", meaning: "Strength that grows slowly and lasts.", when: "Summer", piece: "Swan Garden" },
    { f: "Jade", latin: "Crassula ovata", meaning: "Good fortune and friendship.", when: "All summer", piece: "Glass Globe Terrarium" },
    { f: "Golden Orchid", latin: "Phalaenopsis", meaning: "Joy and new friendship.", when: "Summer", piece: "Golden Orchid Garden" } ] },
  { months: [8, 9], name: "fall", flowers: [
    { f: "African Violet", latin: "Saintpaulia", meaning: "Faithfulness and devotion.", when: "September – October", piece: "Alocasia Garden" },
    { f: "Begonia", latin: "Begonia", meaning: "Warm, harvest colours for cozy homes.", when: "Fall", piece: "Autumn Gourd Garden" },
    { f: "Orchid", latin: "Phalaenopsis", meaning: "Love, beauty and quiet strength.", when: "All year indoors", piece: "Grand Orchid Bowl" },
    { f: "Echeveria", latin: "Echeveria", meaning: "Enduring care.", when: "Fall", piece: "Desert Dish Garden" } ] }
];
const season = seasons.find(s => s.months.includes(new Date().getMonth()));
$("sc-season").textContent = season.name[0].toUpperCase() + season.name.slice(1);
$("sc-thumbs").innerHTML = season.flowers.map(f => { const p = byName(f.piece); return p ? `<div class="sc-thumb"><img src="images/${p.img}.jpg" alt="${f.f}"><span>${f.f}</span></div>` : ""; }).join("");
$("bloom-season").textContent = season.name;

// ===== The studio: pieces on the worktable open their breakdown =====
const stage = $("studio-stage"), bk = $("bk");
const tableX = { cactus: 12, mini: 28, orchid: 56, occasion: 69 }, tilt = { cactus: -3, mini: 2, orchid: -2, occasion: 3 };
$("table-items").innerHTML = categories.map((c, i) => `
  <button class="item" data-cat="${c.key}" style="left:${tableX[c.key]}%;--r:${tilt[c.key]}deg;--dl:${300 + i * 150}ms" aria-label="${c.name}: see the breakdown">
    <span class="item-card"><img src="images/${byName(c.piece).img}.jpg" alt=""></span><span class="item-ring"></span>
    <span class="item-tag">No.0${i + 1} · ${c.name}</span>
  </button>`).join("");
let bkIdx = -1, bkPinned = false, hoverT;
function openBk(i) {
  bkIdx = (i + categories.length) % categories.length;
  const c = categories[bkIdx], p = byName(c.piece);
  $("bk-kicker").textContent = `No.0${bkIdx + 1} · Arrangement breakdown`;
  $("bk-title").innerHTML = `${c.name} <em>· ${p.name}</em>`;
  $("bk-fig").innerHTML = `<img src="images/${p.img}.jpg" alt="${p.name}">` + c.parts.map((s, k) => {
    const side = s.x < 50 ? "left" : "right", dl = `--dl:${200 + k * 120}ms`;
    // labels sit outside the photo, with a leader line running in to the dot
    const line = side === "left" ? `left:-24px;width:calc(${s.x}% + 24px)` : `left:${s.x}%;width:calc(${100 - s.x}% + 24px)`;
    return `<span class="bk-line" style="top:${s.y}%;${line};${dl}"></span>
      <span class="bk-spot" data-n="${k + 1}" style="left:${s.x}%;top:${s.y}%"></span>
      <span class="bk-label ${side}" style="top:${s.y}%;${dl}"><b>${s.t}</b>${s.d}</span>`;
  }).join("");
  // keep wide photos narrow enough that the labels fit beside them
  const fig = $("bk-fig"), fimg = fig.querySelector("img");
  const fit = () => { if (matchMedia("(max-width: 900px)").matches) { fig.style.height = ""; return; }
    const ar = fimg.naturalWidth / fimg.naturalHeight || 1;
    fig.style.height = Math.min(stage.clientHeight * 0.66, (stage.clientWidth * 0.42) / ar) + "px"; };
  fimg.complete ? fit() : fimg.addEventListener("load", fit, { once: true });
  // re-trigger the entrance animation
  fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
  $("bk-list").innerHTML = c.parts.map(s => `<li><span><b>${s.t}</b>${s.d}</span></li>`).join("");
  $("bk-dots").innerHTML = categories.map((_, k) => `<button class="${k === bkIdx ? "active" : ""}" data-k="${k}" aria-label="${categories[k].name}"></button>`).join("");
  $("bk-open").textContent = `Explore ${count(c.key)} ${c.name.toLowerCase()} pieces →`;
  $("bk-open").dataset.cat = c.key;
  bk.hidden = false;
  document.querySelectorAll(".item").forEach(b => b.classList.toggle("active", b.dataset.cat === c.key));
}
function closeBk() { bk.hidden = true; bkPinned = false; bkIdx = -1; document.querySelectorAll(".item").forEach(b => b.classList.remove("active")); }
document.querySelectorAll(".item").forEach((b, i) => {
  b.addEventListener("mouseenter", () => { clearTimeout(hoverT); hoverT = setTimeout(() => openBk(i), 180); });
  b.addEventListener("mouseleave", () => clearTimeout(hoverT));
  b.addEventListener("click", () => { clearTimeout(hoverT); bkPinned = true; openBk(i); });
  b.addEventListener("focus", () => openBk(i));
});
stage.addEventListener("mouseleave", () => { clearTimeout(hoverT); if (!bkPinned && matchMedia("(min-width: 901px)").matches) closeBk(); });
$("bk-close").onclick = closeBk;
$("bk-prev").onclick = () => { bkPinned = true; openBk(bkIdx - 1); };
$("bk-next").onclick = () => { bkPinned = true; openBk(bkIdx + 1); };
$("bk-dots").addEventListener("click", e => { const d = e.target.closest("button"); if (d) { bkPinned = true; openBk(+d.dataset.k); } });
$("bk-open").onclick = () => openCat($("bk-open").dataset.cat);

// 3D tilt: the room turns gently as you move the mouse (cards sit in front, so they shift more)
const scene = $("scene");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  stage.addEventListener("mousemove", e => {
    if (!bk.hidden) return;
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    scene.style.setProperty("--ty", `${(x * 7).toFixed(2)}deg`);
    scene.style.setProperty("--tx", `${(-y * 5).toFixed(2)}deg`);
  });
  stage.addEventListener("mouseleave", () => { scene.style.setProperty("--ty", "0deg"); scene.style.setProperty("--tx", "0deg"); });
}

// dust in the light + a few drifting petals
(function air() {
  const cv = $("petals"), ctx = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, ps = [], running = false;
  const dpr = Math.min(devicePixelRatio, 2);
  const size = () => { W = cv.width = cv.clientWidth * dpr; H = cv.height = cv.clientHeight * dpr; };
  const dust = () => ({ k: "d", x: Math.random() * W, y: Math.random() * H, r: (0.6 + Math.random() * 1.6) * dpr, vx: (Math.random() - .5) * .15, vy: -(.05 + Math.random() * .2), t: Math.random() * 6 });
  const petal = top => ({ k: "p", x: Math.random() * W, y: top ? -20 : Math.random() * H, r: (4 + Math.random() * 4) * dpr, vy: (.3 + Math.random() * .4) * dpr, vx: (Math.random() - .5) * .3, a: Math.random() * 6, va: (Math.random() - .5) * .03,
    c: ["rgba(248,244,236,.8)", "rgba(123,45,59,.5)", "rgba(156,181,154,.65)"][Math.floor(Math.random() * 3)] });
  size(); ps = [...Array.from({ length: 70 }, dust), ...Array.from({ length: 8 }, () => petal(false))];
  addEventListener("resize", size);
  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of ps) {
      if (p.k === "d") {
        p.t += .02; p.x += p.vx + Math.sin(p.t) * .1; p.y += p.vy;
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
        const glowAt = Math.max(0, 1 - Math.abs(p.x / W - .55 - (p.y / H) * -.3) * 3); // brighter inside the light band
        ctx.fillStyle = `rgba(255,244,214,${(.25 + glowAt * .6 + Math.sin(p.t * 2) * .1).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / 60) * .3; p.a += p.va;
        if (p.y > H + 20) Object.assign(p, petal(true));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    requestAnimationFrame(draw);
  }
  new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) draw(); }).observe(stage);
})();

// ===== Flip notebook =====
const book = $("book");
const fl = season.flowers.map(f => ({ ...f, p: byName(f.piece) })).filter(f => f.p);
const infoPage = (f, i) => `<div class="pg"><span class="pg-frame"></span><p class="pg-num">${String(i + 1).padStart(2, "0")} / ${String(fl.length).padStart(2, "0")}</p>
  <p class="pg-flower">${f.f}</p><p class="pg-latin">${f.latin}</p>
  <p class="pg-label">What it means</p><p class="pg-meaning">${f.meaning}</p>
  <span class="pg-pill">In season · ${f.when}</span></div>`;
const photoPage = f => `<div class="pg"><span class="pg-frame"></span><figure class="pg-photo"><img src="images/${f.p.img}.jpg" alt="${f.p.name}"><figcaption>${f.p.name}</figcaption></figure>
  <button class="pg-insp" data-piece="${f.p.name}">See the inspiration →</button></div>`;
const fronts = [`<div class="pg pg-cover"><span class="pg-frame"></span><p class="pg-num">NILOU FLORIST · ${season.name.toUpperCase()}</p><p class="pg-flower">The Garden<br>Notebook</p><p>Turn the page to meet this season\'s flowers →</p></div>`,
  ...fl.map(photoPage)];
const backs = [...fl.map(infoPage), `<div class="pg pg-intro"><span class="pg-frame"></span><p class="pg-flower">One of a kind</p>
  <p>Every piece is designed from scratch around the person it's for. These flowers are a starting point, not a copy.</p>
  <a href="#vision" class="btn" style="margin-top:18px">Request your own piece</a></div>`];
book.innerHTML = `
  <div class="page-base left"><div class="pg pg-intro"><span class="pg-frame"></span><p class="pg-label">Fresh this ${season.name}</p><ul>${fl.map(f => `<li>${f.f}</li>`).join("")}</ul></div></div>
  <div class="page-base right"><div class="pg pg-intro"><span class="pg-frame"></span><p class="pg-flower" style="font-size:40px">Always better<br>with flowers</p></div></div>
  ${fronts.map((fr, i) => `<div class="leaf" data-i="${i}"><div class="face front">${fr}</div><div class="face back">${backs[i]}</div></div>`).join("")}`;
const leaves = [...book.querySelectorAll(".leaf")];
let turned = 0;
function layoutBook() {
  leaves.forEach((l, i) => {
    l.classList.toggle("flipped", i < turned);
    l.style.zIndex = i < turned ? 10 + i : 10 + leaves.length - i;
  });
  $("book-prev").disabled = turned === 0;
  $("book-next").disabled = turned === leaves.length;
}
function turn(dir) {
  const n = turned + dir;
  if (n < 0 || n > leaves.length) return;
  const moving = leaves[dir > 0 ? turned : turned - 1];
  moving.style.zIndex = 50;                 // keep the turning page on top
  turned = n;
  moving.classList.toggle("flipped", dir > 0);
  setTimeout(layoutBook, 600);
  $("book-prev").disabled = turned === 0;
  $("book-next").disabled = turned === leaves.length;
}
$("book-next").onclick = () => turn(1);
$("book-prev").onclick = () => turn(-1);
book.addEventListener("click", e => {
  const insp = e.target.closest(".pg-insp");
  if (insp) { e.stopPropagation(); return openPiece(byName(insp.dataset.piece)); }
  if (e.target.closest("a")) return;
  const leaf = e.target.closest(".leaf"); if (!leaf) return;
  turn(leaf.classList.contains("flipped") ? -1 : 1);
});
let sx = null;
book.addEventListener("pointerdown", e => (sx = e.clientX));
book.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) turn(e.clientX < sx ? 1 : -1); sx = null; });
layoutBook();

// ===== Collage (8 pieces, bento layout) =====
const collageNames = ["Grand Orchid Bowl", "Golden Orchid Garden", "Swan Garden", "Echeveria & Christmas Cactus", "Lovely Garden", "Glass Globe Terrarium", "Autumn Gourd Garden", "White Orchids, Stone Bowl"];
const tapes = ["rgba(156,181,154,.8)", "rgba(184,149,90,.55)", "rgba(123,45,59,.35)"];
$("collage").innerHTML = collageNames.map(byName).filter(Boolean).map((p, i) => `
  <button class="c-item" data-i="${pieces.indexOf(p)}" style="grid-area:${"abcdefgh"[i]};--r:${[-1.5, 2, -2, 1.5, -1, 2, -2, 1][i]}deg;--tr:${[-6, 4, -3, 5][i % 4]}deg;--tape:${tapes[i % 3]}">
    <img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy"><span>No.${String(i + 1).padStart(2, "0")} — ${p.name}</span></button>`).join("");
$("collage").addEventListener("click", e => { const b = e.target.closest(".c-item"); if (b) openPiece(pieces[b.dataset.i]); });

// ===== Browse list =====
$("browse-list").innerHTML = categories.map(c =>
  `<li><button data-cat="${c.key}">${c.name} <small>${count(c.key)} pieces →</small></button></li>`).join("");
$("browse-list").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openCat(b.dataset.cat); });

// ===== Full-screen category page =====
const catpage = $("catpage"), price = $("price");
let currentCat = "cactus";
$("cp-tabs").innerHTML = categories.map(c => `<button class="cp-tab" data-tab="${c.key}">${c.name}</button>`).join("");
$("cp-tabs").addEventListener("click", e => { const t = e.target.closest(".cp-tab"); if (t) { currentCat = t.dataset.tab; renderCat(); } });
price.addEventListener("input", renderCat);
function openCat(key) {
  closeBk();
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
  if (e.key === "Escape") { if (!modal.hidden) closeModal(); else if (catpage.classList.contains("open")) closeCat(); else closeBk(); }
  if (document.activeElement?.closest?.("#book") || e.target === document.body) {
    if (e.key === "ArrowRight" && isInView(book)) turn(1);
    if (e.key === "ArrowLeft" && isInView(book)) turn(-1);
  }
});
function isInView(el) { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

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

document.querySelectorAll(".reveal").forEach(el => io.observe(el));
