const $ = (s) => document.querySelector(s);
const euro = (n) => "€" + n.toFixed(2).replace(".", ",");
const LEVEL_ORDER = { "Beginner": 0, "Gemiddeld": 1, "Gevorderd": 2, "Alle niveaus": 3 };

let activeCat = "Alles";
let cart = JSON.parse(localStorage.getItem("zq-cart") || "[]");
let favs = JSON.parse(localStorage.getItem("zq-favs") || "[]");

function media(p) {
  return p.image
    ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
    : `<div class="art" style="background:${p.bg}">${ART[p.art]}</div>`;
}

/* ---------- Hero & about art ---------- */
["heroCard1", "heroCard2", "heroCard3"].forEach((id, i) => {
  const p = PRODUCTS[[0, 1, 2][i]];
  $("#" + id).innerHTML = media(p);
});
$("#aboutArt").innerHTML = `<div class="art" style="background:#F6EFE6">${ART.granny}</div>`;
$("#year").textContent = new Date().getFullYear();

/* ---------- Filters ---------- */
$("#chips").innerHTML = CATEGORIES.map(
  (c) => `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`
).join("");
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  activeCat = b.dataset.cat;
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
  render();
});
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);

/* ---------- Grid ---------- */
function render() {
  const q = $("#search").value.trim().toLowerCase();
  let list = PRODUCTS.filter(
    (p) =>
      (activeCat === "Alles" || p.category === activeCat) &&
      (p.title + " " + p.desc + " " + p.category).toLowerCase().includes(q)
  );
  const s = $("#sort").value;
  if (s === "price-asc") list.sort((a, b) => a.price - b.price);
  if (s === "price-desc") list.sort((a, b) => b.price - a.price);
  if (s === "level") list.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list
    .map(
      (p) => `
    <article class="card" data-id="${p.id}">
      <div class="card-media">
        ${media(p)}
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Bewaar als favoriet">♥</button>
        <span class="pdf-tag">PDF</span>
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p class="card-meta">${p.level} · ${p.time}</p>
        <div class="card-foot">
          <div><span class="price">${euro(p.price)}</span>${p.oldPrice ? `<span class="old">${euro(p.oldPrice)}</span>` : ""}</div>
          <button class="add" data-add="${p.id}" aria-label="In winkelmand">+</button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

$("#grid").addEventListener("click", (e) => {
  const fav = e.target.closest("[data-fav]");
  const add = e.target.closest("[data-add]");
  if (fav) {
    const id = fav.dataset.fav;
    favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    localStorage.setItem("zq-favs", JSON.stringify(favs));
    fav.classList.toggle("on");
    return;
  }
  if (add) return addToCart(add.dataset.add);
  const card = e.target.closest(".card");
  if (card) openModal(card.dataset.id);
});

/* ---------- Modal ---------- */
let current = null;
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  current = p;
  $("#mMedia").innerHTML = media(p);
  $("#mCat").textContent = p.category + " · Digitaal patroon";
  $("#mTitle").textContent = p.title;
  $("#mPrice").textContent = euro(p.price);
  $("#mOld").textContent = p.oldPrice ? euro(p.oldPrice) : "";
  $("#mMeta").innerHTML = `<span>🧶 ${p.level}</span><span>⏱ ${p.time}</span><span>📄 PDF · NL/EN</span>`;
  $("#mDesc").textContent = p.desc;
  $("#mIncl").innerHTML = p.includes.map((i) => `<li>${i}</li>`).join("");
  $("#mMat").innerHTML = p.materials.map((i) => `<li>${i}</li>`).join("");
  $("#mVideo").href = p.video;
  switchTab("incl");
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("#modal").hidden = true;
  document.body.style.overflow = "";
}
$("#modal").addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
  const t = e.target.closest(".tab");
  if (t) switchTab(t.dataset.tab);
});
function switchTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  $("#mIncl").hidden = name !== "incl";
  $("#mMat").hidden = name !== "mat";
}
$("#mAdd").addEventListener("click", () => {
  addToCart(current.id);
  closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeCart(); }
});

/* ---------- Winkelmand ---------- */
function saveCart() {
  localStorage.setItem("zq-cart", JSON.stringify(cart));
  renderCart();
}
function addToCart(id) {
  if (cart.includes(id)) return toast("Dit patroon zit al in je mandje 🧶");
  cart.push(id);
  saveCart();
  toast("Toegevoegd aan je winkelmand ✓");
  const c = $("#cartCount");
  c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
}
function renderCart() {
  const items = cart.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  $("#cartCount").textContent = items.length;
  $("#cartTotal").textContent = euro(items.reduce((s, p) => s + p.price, 0));
  $("#checkout").disabled = items.length === 0;
  $("#cartItems").innerHTML = items.length
    ? items
        .map(
          (p) => `
      <div class="line">
        <div class="line-media">${media(p)}</div>
        <div class="line-info"><strong>${p.title}</strong><span>PDF · ${euro(p.price)}</span></div>
        <button class="icon-btn" data-remove="${p.id}" aria-label="Verwijderen">✕</button>
      </div>`
        )
        .join("")
    : `<p class="empty-cart">Je mandje is nog leeg.<br/>Tijd voor een nieuw project! 🧶</p>`;
}
$("#cartItems").addEventListener("click", (e) => {
  const r = e.target.closest("[data-remove]");
  if (r) { cart = cart.filter((id) => id !== r.dataset.remove); saveCart(); }
});
function openCart() { $("#drawer").classList.add("open"); $("#drawerBackdrop").classList.add("open"); }
function closeCart() { $("#drawer").classList.remove("open"); $("#drawerBackdrop").classList.remove("open"); }
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#drawerBackdrop").addEventListener("click", closeCart);

$("#checkout").addEventListener("click", () => {
  const items = cart.map((id) => PRODUCTS.find((p) => p.id === id));
  // Eén product met eigen link (bijv. Etsy-listing) → daarheen
  if (items.length === 1 && items[0].checkoutUrl) return window.open(items[0].checkoutUrl, "_blank");
  if (CHECKOUT_URL) return window.open(CHECKOUT_URL, "_blank");
  // Anders: bestelling per e-mail
  const body = items.map((p) => `- ${p.title} (${euro(p.price)})`).join("\n") +
    `\n\nTotaal: ${euro(items.reduce((s, p) => s + p.price, 0))}`;
  location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("Bestelling haakpatronen")}&body=${encodeURIComponent("Hoi Ziba,\n\nIk wil graag deze patronen bestellen:\n" + body)}`;
});

/* ---------- Toast ---------- */
let tt;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove("show"), 2200);
}

render();
renderCart();
