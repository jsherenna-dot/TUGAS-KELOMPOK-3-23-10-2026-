// Menu navigasi responsif untuk tablet dan mobile.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });
  mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

// Filter pencarian dan kategori pada halaman direktori.
const filterForm = document.querySelector("#filter-form");
if (filterForm) {
  const cards = [...document.querySelectorAll("#directory-list .product-card")];
  const queryInput = document.querySelector("#filter-query");
  const categoryInput = document.querySelector("#filter-category");
  const locationInput = document.querySelector("#filter-location");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty-state");
  const runFilter = () => {
    const q = (queryInput?.value || "").trim().toLowerCase();
    const cat = (categoryInput?.value || "").toLowerCase();
    const loc = (locationInput?.value || "").toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const text = (card.dataset.search + " " + card.textContent).toLowerCase();
      const match = (!q || text.includes(q)) &&
        (!cat || card.dataset.category.toLowerCase().includes(cat)) &&
        (!loc || card.dataset.location.toLowerCase().includes(loc));
      card.hidden = !match;
      if (match) shown++;
    });
    if (count) count.textContent = `Menampilkan ${shown} dari ${cards.length} pilihan.`;
    if (empty) empty.hidden = shown !== 0;
  };
  filterForm.addEventListener("submit", e => { e.preventDefault(); runFilter(); });
  [queryInput, categoryInput, locationInput].forEach(el => el?.addEventListener("input", runFilter));
  const params = new URLSearchParams(location.search);
  if (params.get("category") && categoryInput) categoryInput.value = params.get("category");
  if (params.get("q") && queryInput) queryInput.value = params.get("q");
  runFilter();
}

// Pencarian ringkas dari halaman beranda menuju halaman direktori.
const homeSearch = document.querySelector("[data-search-target]");
if (homeSearch) {
  homeSearch.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(homeSearch);
    const params = new URLSearchParams();
    if (data.get("q")) params.set("q", data.get("q"));
    if (data.get("location")) params.set("location", data.get("location"));
    window.location.href = `${homeSearch.dataset.searchTarget}?${params.toString()}`;
  });
}
