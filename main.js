// ===== Lookbook data =====
// cats: one or more of cactus, mini, orchid, bouquet, occasion
// occasion: shown as the label for Occasions pieces
// Prices marked P are PLACEHOLDERS. Confirm with Azadeh.
const P = n => n;
const pieces = [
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
const catNames = { cactus: "Cactus & Succulents", mini: "Miniature Living Garden", orchid: "Orchids", bouquet: "Bouquets & Centrepieces", occasion: "Occasions" };

// ===== Lookbook filters =====
// "All" view mixes categories so the first screen shows variety
const mixed = (() => {
  const groups = {};
  pieces.forEach(p => (groups[p.cats[0]] ||= []).push(p));
  const order = ["orchid", "mini", "bouquet", "cactus", "occasion"], out = [];
  while (out.length < pieces.length) order.forEach(k => groups[k]?.length && out.push(groups[k].shift()));
  return out;
})();
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const price = document.getElementById("price");
const priceOut = document.getElementById("price-out");
let cat = "all", shown = 12;
const moreBtn = document.getElementById("more");
moreBtn.onclick = () => { shown += 12; render(); };

function render() {
  const max = +price.value;
  priceOut.textContent = max >= 270 ? "Any" : `$${max}`;
  const pool = cat === "all" ? mixed : pieces;
  const all = pool.filter(p => (cat === "all" || p.cats.includes(cat)) && p.price <= max);
  const list = all.slice(0, shown);
  moreBtn.hidden = all.length <= shown;
  // Editorial rhythm: every 7th piece is large, a few are tall
  // Only sharp photos get the large tiles: 1 big + 1 tall per block of 12
  const sizes = list.map(() => "");
  for (let b = 0; b < list.length; b += 12) {
    const block = list.slice(b, b + 12).map((p, j) => [p, b + j]).filter(([p]) => !p.lowres);
    if (block[0]) sizes[block[0][1]] = "big";
    if (block[3] || block[1]) sizes[(block[3] || block[1])[1]] = "tall";
  }
  const size = i => sizes[i];
  grid.innerHTML = list.map((p, i) => `
    <button class="card ${size(i)}" data-i="${pieces.indexOf(p)}">
      <img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <div class="card-info">
        <p class="label">${p.occasion || catNames[p.cats[0]]}</p>
        <h3>${p.name}</h3>
        <p class="price">from $${p.price}</p>
        <ul class="card-made">${p.made.slice(0, 3).map(m => `<li>${m}</li>`).join("")}</ul>
      </div>
    </button>`).join("");
  empty.hidden = list.length > 0;
}
document.getElementById("tabs").addEventListener("click", e => {
  const t = e.target.closest(".tab"); if (!t) return;
  document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
  t.classList.add("active"); cat = t.dataset.cat; shown = 12; render();
});
price.addEventListener("input", () => { shown = 12; render(); });

// ===== In season now =====
const seasons = [
  { months: [11, 0, 1], name: "Winter", line: "Holiday and Valentine's pieces, plus living plants that last all winter.", picks: ["Echeveria & Christmas Cactus", "Holiday Basket", "White Orchid Globe", "Lovely Amy"] },
  { months: [2, 3, 4], name: "Spring", line: "Easter gardens, Mother's Day blooms and fresh orchids.", picks: ["Bunny Ear Cactus Garden", "Spring Hen Garden", "Berry Orchid Teacup", "Red Rose Shell"] },
  { months: [5, 6, 7], name: "Summer", line: "Low-care succulents and cacti that love the sun.", picks: ["Barrel Cactus Garden", "Swan Garden", "Glass Globe Terrarium", "Golden Orchid Garden"] },
  { months: [8, 9, 10], name: "Fall", line: "Harvest colours, warm gardens and cozy centrepieces.", picks: ["Autumn Gourd Garden", "Alocasia Garden", "Fireside Nest", "Grand Orchid Bowl"] }
];
// November leans into the holidays
const month = new Date().getMonth();
const season = month === 10 ? seasons[0] : seasons.find(x => x.months.includes(month));
document.getElementById("season-name").textContent = season.name;
document.getElementById("season-line").textContent = season.line;
document.getElementById("season-grid").innerHTML = season.picks.map(n => pieces.find(p => p.name === n)).filter(Boolean).map(p => `
  <button class="season-card" data-i="${pieces.indexOf(p)}">
    <img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy">
    <span class="season-name">${p.name}</span><span class="season-price">from $${p.price}</span>
  </button>`).join("");

// ===== Detail modal =====
const modal = document.getElementById("modal");
let current = null;
function openPiece(e) {
  const c = e.target.closest(".card, .season-card"); if (!c) return;
  current = pieces[c.dataset.i];
  const m = id => document.getElementById(id);
  m("m-img").src = `images/${current.img}.jpg`; m("m-img").alt = current.name;
  m("m-cat").textContent = current.occasion || catNames[current.cats[0]];
  m("m-name").textContent = current.name;
  m("m-price").textContent = `Similar pieces from $${current.price}`;
  m("m-desc").textContent = current.desc;
  m("m-list").innerHTML = current.made.map(x => `<li>${x}</li>`).join("");
  modal.hidden = false;
}
grid.addEventListener("click", openPiece);
document.getElementById("season-grid").addEventListener("click", openPiece);
const closeModal = () => (modal.hidden = true);
document.getElementById("close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// ===== Creative brief =====
const form = document.getElementById("brief-form");
const steps = [...document.querySelectorAll(".step")];
const stepLabels = [...document.querySelectorAll("#stepper li")];
const back = document.getElementById("back"), next = document.getElementById("next");
const err = document.getElementById("error");
const budget = document.getElementById("budget"), budgetOut = document.getElementById("budget-out");
let step = 0, inspiration = null;

budget.addEventListener("input", () => (budgetOut.textContent = `$${budget.value}`));
// Earliest date = 2 days from today
const d = new Date(); d.setDate(d.getDate() + 2);
document.getElementById("date").min = d.toISOString().slice(0, 10);
// Hide address for pickup
form.addEventListener("change", e => {
  if (e.target.name === "method") document.getElementById("address-field").hidden = e.target.value === "Pickup";
});

function show(n) {
  step = n;
  steps.forEach((s, i) => s.classList.toggle("active", i === n));
  stepLabels.forEach((l, i) => { l.classList.toggle("active", i === n); l.classList.toggle("done", i < n); });
  back.hidden = n === 0;
  next.textContent = n === 3 ? "Send request" : "Next";
  err.hidden = true;
  if (n === 3) buildReview();
}
function val(name) { return form.elements[name]?.value?.trim() || ""; }
function validate() {
  const need = [
    () => form.querySelector("[name=occasion]:checked") ? "" : "Please choose an occasion.",
    () => val("rname") ? "" : "Please add the recipient's name.",
    () => !val("date") ? "Please pick a date." :
          (form.querySelector("[name=method]:checked").value === "Delivery" && !val("address")) ? "Please add a delivery address." :
          !val("yname") || !val("ycontact") ? "Please add your name and contact." : ""
  ][step];
  const msg = need ? need() : "";
  err.textContent = msg; err.hidden = !msg; return !msg;
}
function buildReview() {
  const colours = [...form.querySelectorAll("[name=colours]:checked")].map(c => c.value).join(", ") || "Azadeh's choice";
  const method = form.querySelector("[name=method]:checked").value;
  const rows = [
    ["Occasion", form.querySelector("[name=occasion]:checked")?.value],
    ["Budget", `$${budget.value}`],
    inspiration && ["Inspired by", inspiration.name],
    ["For", `${val("rname")}${val("relation") ? ` (${val("relation")})` : ""}`],
    ["Colours", colours],
    val("about") && ["About them", val("about")],
    ["Delivery", `${method} on ${val("date")}${method === "Delivery" ? ` to ${val("address")}` : ""}`],
    val("message") && ["Card message", `"${val("message")}"`],
    ["Your contact", `${val("yname")} · ${val("ycontact")}`]
  ].filter(Boolean);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  document.getElementById("review").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
}
next.onclick = () => {
  if (!validate()) return;
  if (step < 3) return show(step + 1);
  form.hidden = true;
  document.getElementById("stepper").hidden = true;
  document.getElementById("confirm").hidden = false;
  document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
};
back.onclick = () => show(step - 1);
document.getElementById("restart").onclick = () => {
  form.reset(); setInspiration(null); budgetOut.textContent = "$100";
  document.getElementById("address-field").hidden = false;
  form.hidden = false; document.getElementById("stepper").hidden = false;
  document.getElementById("confirm").hidden = true; show(0);
};

// Live preview of the brief
function updatePreview() {
  const occ = form.querySelector("[name=occasion]:checked")?.value;
  const colours = [...form.querySelectorAll("[name=colours]:checked")].map(c => c.value);
  const name = val("rname"), rel = val("relation");
  const set = (id, v, fallback) => { const el = document.getElementById(id); el.textContent = v || fallback; el.classList.toggle("empty-val", !v); };
  set("pv-occ", occ, "Occasion");
  set("pv-for", name ? `For ${name}${rel ? `, ${rel}` : ""}` : "", "Who it's for");
  set("pv-budget", `$${budget.value}`, "");
  set("pv-col", colours.join(" · "), "Colours they love");
  set("pv-date", val("date") ? `${form.querySelector("[name=method]:checked").value} on ${val("date")}` : "", "Date");
  set("pv-msg", val("message") ? `"${val("message")}"` : "", "Card message");
  document.getElementById("pv-img").src = inspiration ? `images/${inspiration.img}.jpg` : "images/grand-orchid-bowl.jpg";
  document.getElementById("pv-inspo").textContent = inspiration ? `Inspired by ${inspiration.name}` : "Designed by Azadeh";
}
form.addEventListener("input", updatePreview);
form.addEventListener("change", updatePreview);

// Start brief from a lookbook piece or a hero button
function setInspiration(p) {
  inspiration = p; setTimeout(updatePreview);
  document.getElementById("inspo").hidden = !p;
  if (p) {
    document.getElementById("inspo-img").src = `images/${p.img}.jpg`;
    document.getElementById("inspo-name").textContent = p.name;
    budget.value = Math.max(60, p.price); budgetOut.textContent = `$${budget.value}`;
    const occ = p.occasion && [...form.querySelectorAll("[name=occasion]")].find(r => p.occasion.includes(r.value.replace("’","'")) || r.value.includes(p.occasion));
    if (occ) occ.checked = true;
  }
}
document.getElementById("inspo-clear").onclick = () => setInspiration(null);
document.getElementById("m-inspo").onclick = () => {
  setInspiration(current); closeModal(); show(0);
  document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
};
document.querySelectorAll("[data-brief-occasion]").forEach(b => b.onclick = () => {
  const occ = form.querySelector(`[name=occasion][value="${b.dataset.briefOccasion}"]`);
  if (occ) occ.checked = true;
  show(0); document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
});

render();
updatePreview();

// ===== Story-to-flowers compare slider =====
const compare = document.getElementById("compare");
const cRange = document.getElementById("compare-range");
cRange.addEventListener("input", () => compare.style.setProperty("--pos", cRange.value + "%"));

// Hotspots highlight the matching interpretation
const interpret = document.querySelector(".interpret");
function focusN(n) {
  interpret.classList.toggle("focus", !!n);
  document.querySelectorAll(".interpret li, .hotspot").forEach(el => el.classList.toggle("on", el.dataset.n === n));
}
document.querySelectorAll(".hotspot").forEach(h => {
  h.addEventListener("mouseenter", () => focusN(h.dataset.n));
  h.addEventListener("mouseleave", () => focusN(null));
  h.addEventListener("click", () => focusN(h.dataset.n));
});
document.querySelectorAll(".interpret li").forEach(li => {
  li.addEventListener("mouseenter", () => focusN(li.dataset.n));
  li.addEventListener("mouseleave", () => focusN(null));
});
// Hotspots sit above the drag layer only where the photo shows
function hotspotLayer() {
  const pos = +cRange.value;
  document.querySelectorAll(".hotspot").forEach(h => {
    const visible = parseFloat(h.style.left) > pos;
    h.style.zIndex = visible ? 5 : 1;
    h.style.opacity = visible ? 1 : 0;
  });
}
cRange.addEventListener("input", hotspotLayer);
hotspotLayer();

// ===== Calm scroll reveals =====
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
