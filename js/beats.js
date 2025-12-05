// js/beats.js

// DATA
const beats = [
  // Trap
  { id: 1, nombre: "Midnight Trap", genero: "Trap", bpm: 140, precio: 25000 },
  { id: 2, nombre: "Street Lights", genero: "Trap", bpm: 142, precio: 27000 },
  { id: 3, nombre: "Neon Shadows", genero: "Trap", bpm: 138, precio: 26000 },
  { id: 4, nombre: "Dark Alley", genero: "Trap", bpm: 144, precio: 30000 },
  { id: 5, nombre: "808 Dreams", genero: "Trap", bpm: 150, precio: 32000 },
  { id: 6, nombre: "City Pressure", genero: "Trap", bpm: 136, precio: 26000 },
  { id: 7, nombre: "Cloudy Nights", genero: "Trap", bpm: 132, precio: 24000 },
  { id: 8, nombre: "Mid City Bounce", genero: "Trap", bpm: 145, precio: 28000 },

  // Reggaetón
  { id: 9, nombre: "Neon Reggaetón", genero: "Reggaetón", bpm: 96, precio: 30000 },
  { id: 10, nombre: "Perreo Glow", genero: "Reggaetón", bpm: 94, precio: 28000 },
  { id: 11, nombre: "Noche en Medellín", genero: "Reggaetón", bpm: 92, precio: 32000 },
  { id: 12, nombre: "Brillo Caribe", genero: "Reggaetón", bpm: 98, precio: 31000 },
  { id: 13, nombre: "Playa Oscura", genero: "Reggaetón", bpm: 100, precio: 29000 },
  { id: 14, nombre: "Flow de Barrio", genero: "Reggaetón", bpm: 94, precio: 26000 },
  { id: 15, nombre: "Rumba Neón", genero: "Reggaetón", bpm: 96, precio: 27000 },
  { id: 16, nombre: "Noche Rota", genero: "Reggaetón", bpm: 92, precio: 25000 },

  // Drill
  { id: 17, nombre: "Cold Streets", genero: "Drill", bpm: 142, precio: 27000 },
  { id: 18, nombre: "Mask On", genero: "Drill", bpm: 144, precio: 29000 },
  { id: 19, nombre: "Concrete Jungle", genero: "Drill", bpm: 140, precio: 28000 },
  { id: 20, nombre: "Night Rider", genero: "Drill", bpm: 138, precio: 26000 },
  { id: 21, nombre: "North Side", genero: "Drill", bpm: 146, precio: 31000 },
  { id: 22, nombre: "Shadow Block", genero: "Drill", bpm: 148, precio: 30000 },
  { id: 23, nombre: "Cold Neon", genero: "Drill", bpm: 150, precio: 32000 },
  { id: 24, nombre: "District 7", genero: "Drill", bpm: 144, precio: 28000 },

  // R&B
  { id: 25, nombre: "Moonlight Drive", genero: "R&B", bpm: 85, precio: 26000 },
  { id: 26, nombre: "Soft Glow", genero: "R&B", bpm: 88, precio: 27000 },
  { id: 27, nombre: "Late Vibes", genero: "R&B", bpm: 82, precio: 25000 },
  { id: 28, nombre: "Purple Sky", genero: "R&B", bpm: 80, precio: 29000 },
  { id: 29, nombre: "Midnight Cruise", genero: "R&B", bpm: 84, precio: 30000 },
  { id: 30, nombre: "Silk Waves", genero: "R&B", bpm: 86, precio: 28000 },
  { id: 31, nombre: "Neon Smoke", genero: "R&B", bpm: 83, precio: 26000 },
  { id: 32, nombre: "Lo-Fi Room", genero: "R&B", bpm: 78, precio: 24000 },

  // Extras
  { id: 33, nombre: "Skyline Bounce", genero: "Trap", bpm: 139, precio: 26000 },
  { id: 34, nombre: "Barrio Nights", genero: "Reggaetón", bpm: 95, precio: 28000 },
  { id: 35, nombre: "Electric Drill", genero: "Drill", bpm: 147, precio: 31000 },
  { id: 36, nombre: "Soul Lights", genero: "R&B", bpm: 82, precio: 27000 },
  { id: 37, nombre: "Trap de Estudio", genero: "Trap", bpm: 141, precio: 27000 },
  { id: 38, nombre: "Puerto Neón", genero: "Reggaetón", bpm: 101, precio: 30000 },
  { id: 39, nombre: "Block Stories", genero: "Drill", bpm: 143, precio: 29000 },
  { id: 40, nombre: "Velvet Room", genero: "R&B", bpm: 79, precio: 26000 }
];

function formatCOP(v) {
  return `$${v.toLocaleString("es-CO")} COP`;
}

function getCart() {
  return JSON.parse(localStorage.getItem("ufs_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("ufs_cart", JSON.stringify(cart));
}

function getPurchases() {
  return JSON.parse(localStorage.getItem("ufs_purchases") || "[]");
}

function savePurchases(purchases) {
  localStorage.setItem("ufs_purchases", JSON.stringify(purchases));
}

// RENDER DASHBOARD
let currentPlayingId = null;
let currentInterval = null;

function renderBeats() {
  const container = document.getElementById("beatsContainer");
  if (!container) return;

  const searchTerm = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const genreFilter = document.getElementById("genreFilter")?.value || "all";

  const genres = ["Trap", "Drill", "Reggaetón", "R&B"];
  container.innerHTML = "";

  genres.forEach((genre) => {
    let list = beats.filter(b => b.genero === genre);

    if (genreFilter !== "all") list = list.filter(b => b.genero === genreFilter);
    if (searchTerm) list = list.filter(b => b.nombre.toLowerCase().includes(searchTerm));

    if (!list.length) return;

    const section = document.createElement("section");
    section.className = "mb-4";

    const title = document.createElement("h2");
    title.className = "h5 text-white mb-3";
    title.textContent = `${genre} Beats`;
    section.appendChild(title);

    const row = document.createElement("div");
    row.className = "row g-3";

    list.forEach(beat => {
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 col-lg-4";

      const card = document.createElement("div");
      card.className = "beat-card p-3 h-100";
      card.dataset.beatId = beat.id;

      const header = document.createElement("div");
      header.className = "d-flex justify-content-between align-items-start mb-2";
      header.innerHTML = `
        <div>
          <h3 class="h6 mb-1 text-white">${beat.nombre}</h3>
          <span class="genre-badge badge bg-secondary">${beat.genero} · ${beat.bpm} BPM</span>
        </div>
        <div class="text-end">
          <span class="small text-muted">Precio</span><br>
          <strong class="text-neon">${formatCOP(beat.precio)}</strong>
        </div>
      `;

      const progress = document.createElement("div");
      progress.className = "progress my-2";
      const bar = document.createElement("div");
      bar.className = "progress-bar";
      bar.id = `progress-${beat.id}`;
      bar.style.width = "0%";
      progress.appendChild(bar);

      const btns = document.createElement("div");
      btns.className = "d-flex justify-content-between align-items-center mt-2";

      const playBtn = document.createElement("button");
      playBtn.className = "btn btn-sm btn-outline-neon";
      playBtn.textContent = "▶ Play";
      playBtn.addEventListener("click", () => handlePlay(beat.id));

      const cartBtn = document.createElement("button");
      cartBtn.className = "btn btn-sm btn-neon";
      cartBtn.textContent = "Agregar al carrito";
      cartBtn.addEventListener("click", () => addToCart(beat.id));

      btns.appendChild(playBtn);
      btns.appendChild(cartBtn);

      card.appendChild(header);
      card.appendChild(progress);
      card.appendChild(btns);

      col.appendChild(card);
      row.appendChild(col);
    });

    section.appendChild(row);
    container.appendChild(section);
  });
}

function resetPlayer() {
  if (currentInterval) clearInterval(currentInterval);
  currentInterval = null;

  if (currentPlayingId !== null) {
    const card = document.querySelector(`.beat-card[data-beat-id="${currentPlayingId}"]`);
    const bar = document.getElementById(`progress-${currentPlayingId}`);
    if (card) card.classList.remove("beat-playing");
    if (bar) bar.style.width = "0%";
  }
  currentPlayingId = null;
}

function handlePlay(id) {
  if (currentPlayingId === id) {
    resetPlayer();
    return;
  }

  resetPlayer();
  currentPlayingId = id;

  const card = document.querySelector(`.beat-card[data-beat-id="${id}"]`);
  const bar = document.getElementById(`progress-${id}`);
  if (!card || !bar) return;

  card.classList.add("beat-playing");
  let progress = 0;

  currentInterval = setInterval(() => {
    progress += 5;
    if (progress > 100) {
      resetPlayer();
      return;
    }
    bar.style.width = `${progress}%`;
  }, 200);
}

// CARRITO
function updateCartUI() {
  const cart = getCart();
  const list = document.getElementById("cartItems");
  const totalSpan = document.getElementById("cartTotal");
  const countBadge = document.getElementById("cartCount");
  if (!list || !totalSpan || !countBadge) return;

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const beat = beats.find(b => b.id === item.beatId);
    if (!beat) return;
    total += beat.precio;

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center bg-transparent text-white border-secondary";
    li.innerHTML = `
      <div>
        <div class="small fw-semibold">${beat.nombre}</div>
        <div class="small text-muted">${beat.genero} · ${formatCOP(beat.precio)}</div>
      </div>
    `;

    const btn = document.createElement("button");
    btn.className = "btn btn-sm btn-outline-light";
    btn.textContent = "Quitar";
    btn.addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart(cart);
      updateCartUI();
    });

    li.appendChild(btn);
    list.appendChild(li);
  });

  totalSpan.textContent = formatCOP(total);
  countBadge.textContent = cart.length;
}

function addToCart(id) {
  const cart = getCart();
  cart.push({ beatId: id });
  saveCart(cart);
  updateCartUI();
}

function checkout() {
  const cart = getCart();
  const user = getCurrentUser && getCurrentUser();
  if (!cart.length) {
    alert("Tu carrito está vacío.");
    return;
  }
  if (!user) {
    alert("Debes iniciar sesión para comprar.");
    return;
  }

  const purchases = getPurchases();
  const fecha = new Date().toLocaleDateString("es-CO");

  cart.forEach(item => {
    const beat = beats.find(b => b.id === item.beatId);
    if (!beat) return;
    purchases.push({
      userEmail: user.email,
      nombre: beat.nombre,
      genero: beat.genero,
      licencia: "Básica",
      fecha
    });
  });

  savePurchases(purchases);
  saveCart([]);
  updateCartUI();
  alert("Compra realizada exitosamente (simulada). Revisa 'Mi Cuenta'.");
}

function clearCart() {
  saveCart([]);
  updateCartUI();
}

// MI CUENTA
function renderPurchases() {
  const tbody = document.getElementById("purchasesTableBody");
  if (!tbody) return;
  const user = getCurrentUser && getCurrentUser();
  if (!user) return;

  const purchases = getPurchases().filter(p => p.userEmail === user.email);
  tbody.innerHTML = "";

  purchases.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nombre}</td>
      <td>${p.genero}</td>
      <td>${p.licencia}</td>
      <td>${p.fecha}</td>
    `;
    tbody.appendChild(tr);
  });
}

// INIT
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("beatsContainer")) {
    renderBeats();
    updateCartUI();

    const searchInput = document.getElementById("searchInput");
    const genreFilter = document.getElementById("genreFilter");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const clearCartBtn = document.getElementById("clearCartBtn");

    if (searchInput) searchInput.addEventListener("input", renderBeats);
    if (genreFilter) genreFilter.addEventListener("change", renderBeats);
    if (checkoutBtn) checkoutBtn.addEventListener("click", checkout);
    if (clearCartBtn) clearCartBtn.addEventListener("click", clearCart);
  }

  if (document.getElementById("purchasesTableBody")) {
    renderPurchases();
  }
});
