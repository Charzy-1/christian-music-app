/* ===== Shared on every page ===== */

// 1. Mobile hamburger menu: toggle the "hidden" class and keep ARIA in sync
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("hidden") === false;
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// 2. Highlight the link for the current page
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#menu a").forEach((a) => {
  if (a.getAttribute("href") === here) {
    a.classList.add("text-gold");
    a.setAttribute("aria-current", "page");
  }
});

// 3. Footer year
document.getElementById("year").textContent = new Date().getFullYear();


/* ===== Music page: build song cards from data ===== */
const songsEl = document.getElementById("songs");
if (songsEl) {
  // Order of links in each song's "l" array matches this list
  const platforms = ["Spotify", "Apple Music", "YouTube Music", "Audiomack", "Boomplay"];
  const songs = [
    { t: "Still Waters",       y: "2026 · Single", l: ["#", "#", "#", "#", "#"] },
    { t: "Light of the World", y: "2026 · Single", l: ["#", "#", "#", "#", "#"] },
    { t: "Come Alive",         y: "2025 · Single", l: ["#", "#", "#", "#", "#"] },
    { t: "Hold Me Close",      y: "2025 · Single", l: ["#", "#", "#", "#", "#"] },
    { t: "Grace Abounds",      y: "2024 · Album",  l: ["#", "#", "#", "#", "#"] },
    { t: "Morning Prayer",     y: "2024 · Album",  l: ["#", "#", "#", "#", "#"] },
  ];

  songsEl.innerHTML = songs.map((s) => `
    <article class="flex flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/10">
      <div class="mb-4 grid aspect-square place-items-center rounded-xl bg-linear-to-br from-navy to-indigo-700 text-6xl text-gold" aria-hidden="true">♪</div>
      <h2 class="font-display text-xl font-bold text-navy">${s.t}</h2>
      <p class="mb-4 text-sm text-slate-500">${s.y}</p>
      <div class="mt-auto flex flex-wrap gap-2">
        ${s.l.map((url, i) => `<a href="${url}" target="_blank" rel="noopener" class="rounded-full border border-navy/20 px-3 py-1 text-xs font-medium text-navy hover:bg-navy hover:text-white">${platforms[i]}</a>`).join("")}
      </div>
    </article>`).join("");
}


/* ===== Home page: click-to-load YouTube video (faster page load) ===== */
const yt = document.getElementById("yt");
if (yt) {
  const id = yt.dataset.id; // replace data-id in index.html with your video ID
  yt.innerHTML = `
    <button class="group relative block h-full w-full" aria-label="Play featured video">
      <img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="" class="h-full w-full object-cover">
      <span class="absolute inset-0 grid place-items-center bg-navy/40 group-hover:bg-navy/20">
        <span class="grid h-16 w-16 place-items-center rounded-full bg-gold text-2xl text-navy">▶</span>
      </span>
    </button>`;
  yt.querySelector("button").addEventListener("click", () => {
    yt.innerHTML = `<iframe class="h-full w-full" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="Featured video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  });
}


/* ===== Contact page: open the visitor's email app with the message filled in ===== */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
    location.href = `mailto:hello@selahmusic.app?subject=${encodeURIComponent("Message from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
    form.reset();
  });
}
