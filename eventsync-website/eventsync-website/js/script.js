const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka menu");
    });
  });
}

// Demo pencarian: menampilkan vendor contoh yang sesuai kata kunci.
const searchForm = document.querySelector("#search-form");
const searchQuery = document.querySelector("#search-query");
const searchLocation = document.querySelector("#search-location");
const feedback = document.querySelector("#search-feedback");
const vendorCards = [...document.querySelectorAll("#vendor .product-card")];

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchQuery.value.trim().toLowerCase();
    const location = searchLocation.value.trim().toLowerCase();
    let visibleCount = 0;

    vendorCards.forEach((card) => {
      const searchableText = (card.dataset.search + " " + card.textContent).toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      const matchesLocation = !location || searchableText.includes(location);
      const show = matchesQuery && matchesLocation;
      card.hidden = !show;
      if (show) visibleCount++;
    });

    feedback.textContent = visibleCount
      ? `${visibleCount} vendor contoh ditemukan.`
      : "Belum ada vendor contoh yang cocok. Coba kata kunci atau lokasi lain.";
    document.querySelector("#vendor").scrollIntoView({ behavior: "smooth" });
  });
}

// Tautan navigasi aktif mengikuti section yang sedang terlihat.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
if ("IntersectionObserver" in window && sections.length && navLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}
