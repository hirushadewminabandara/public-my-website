(function () {
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const iconSun = document.getElementById("themeIconSun");
  const iconMoon = document.getElementById("themeIconMoon");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("hdb_theme", theme);
    } catch (e) {}
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === "dark" ? "none" : "block";
      iconMoon.style.display = theme === "dark" ? "block" : "none";
    }
  }

  let saved = "light";
  try {
    saved = localStorage.getItem("hdb_theme") || "light";
  } catch (e) {}
  applyTheme(saved);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }
})();
