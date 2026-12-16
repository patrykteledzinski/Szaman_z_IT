// Nowa strona główna: menu na telefonie, przełącznik języka, podświetlanie sekcji w menu.
(function () {
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  if (burger && menu) {
    const ustaw = (otwarte) => {
      menu.classList.toggle("otwarte", otwarte);
      burger.setAttribute("aria-expanded", String(otwarte));
      burger.innerHTML = otwarte
        ? '<i class="fas fa-times" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    };
    burger.addEventListener("click", () => ustaw(!menu.classList.contains("otwarte")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) ustaw(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") ustaw(false); });
  }

  // Przełącznik języka korzysta z js/lang.js (setLanguage zna odpowiedniki podstron).
  document.querySelectorAll(".jezyki button").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.getAttribute("aria-pressed") === "true") return;
      if (window.setLanguage) window.setLanguage(b.dataset.lang);
    });
  });

  // Podświetlenie w menu sekcji, którą właśnie widać.
  const linki = new Map();
  document.querySelectorAll('.menu a[href^="#"]').forEach((a) => linki.set(a.getAttribute("href").slice(1), a));
  if ("IntersectionObserver" in window && linki.size) {
    const obs = new IntersectionObserver((wpisy) => {
      wpisy.forEach((w) => {
        const a = linki.get(w.target.id);
        if (a && w.isIntersecting) {
          linki.forEach((x) => x.removeAttribute("aria-current"));
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    linki.forEach((_, id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
    // Na samej górze (hero) nic nie podświetlamy.
    const hero = document.querySelector(".hero");
    if (hero) new IntersectionObserver((w) => {
      if (w[0].isIntersecting) linki.forEach((x) => x.removeAttribute("aria-current"));
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }
})();
