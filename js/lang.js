// Wspólny przełącznik języka dla wszystkich stron (PL / EN / RU / 中文).
// Dołączany jako <script src="/js/lang.js"></script> na każdej stronie.
(function () {
  // Ustaw na true, gdy wersja rosyjska będzie gotowa do pokazania.
  const SHOW_RU = false;

  // Odpowiedniki podstron w poszczególnych językach.
  const ROUTES = [
    { pl: "/index.html", en: "/eng/index.html", ru: "/rus/index.html" },
    { pl: "/index.html", en: "/eng/taichi.html", ru: "/rus/index.html", zh: "/zh/taichi.html" },
    { pl: "/nazdrowiepl.html", en: "/eng/nazdrowiepl.html", ru: "/rus/index.html" },
    { pl: "/wspolpraca.html", en: "/eng/cooperation.html", ru: "/rus/wspolpraca.html" },
    { pl: "/debugowaniecienia.html", en: "/eng/shadowdebugging.html", ru: "/rus/debugowaniecienia.html" },
    { pl: "/kontakt.html", en: "/eng/contact.html", ru: "/rus/kontakt.html" },
  ];

  // Po chińsku jest na razie tylko strona o Tai Chi.
  const ZH_HOME = "/zh/taichi.html";

  function storage(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) {
      return null;
    }
  }

  function normalize(path) {
    if (path === "" || path.endsWith("/")) path += "index.html";
    if (!path.endsWith(".html")) path += ".html"; // adresy bez rozszerzenia
    return path;
  }

  function currentRoute() {
    const path = normalize(window.location.pathname);
    return (
      ROUTES.find((r) => [r.pl, r.en, r.ru, r.zh].filter(Boolean).some((p) => p.split("#")[0] === path)) ||
      ROUTES[0]
    );
  }

  window.setLanguage = function (lang) {
    storage("site-lang", lang);
    window.location.href = currentRoute()[lang] || (lang === "zh" ? ZH_HOME : "/index.html");
  };

  // Automatyczne wykrycie języka — tylko przy pierwszej wizycie
  // i tylko na polskiej stronie głównej (żeby nie było pętli przekierowań).
  const path = normalize(window.location.pathname);
  if (!storage("site-lang") && path === "/index.html") {
    const lang = (navigator.language || "").toLowerCase();
    if (lang.startsWith("en")) window.location.replace("/eng/index.html");
    else if (lang.startsWith("zh")) window.location.replace(ZH_HOME);
    else if (SHOW_RU && lang.startsWith("ru")) window.location.replace("/rus/index.html");
  }

  // Wstawienie flag pod nagłówkiem strony.
  function renderSwitcher() {
    if (document.querySelector(".lang-switch")) return;
    const header = document.querySelector(".tm-site-header");
    if (!header) return;

    const langs = [
      ["pl", "🇵🇱", "Polski"],
      ["en", "🇬🇧", "English"],
      ["zh", "中文", "中文"],
    ];
    if (SHOW_RU) langs.push(["ru", "🇷🇺", "Русский"]);

    const nav = document.createElement("div");
    nav.className = "lang-switch";
    nav.style.cssText =
      "display:flex;gap:10px;align-items:center;margin-left:20px;font-size:20px;";
    langs.forEach(([code, flag, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = flag;
      btn.title = label;
      btn.setAttribute("aria-label", label);
      btn.style.cssText = "background:none;border:0;padding:0;cursor:pointer;font-size:inherit;";
      btn.addEventListener("click", () => window.setLanguage(code));
      nav.appendChild(btn);
    });
    header.insertAdjacentElement("afterend", nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSwitcher);
  } else {
    renderSwitcher();
  }
})();
