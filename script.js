(() => {
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applyScheme(scheme) {
    if (!meta) return;
    meta.content = scheme === "light" || scheme === "dark" ? scheme : "light dark";
  }

  if (toggleBtn && meta) {
    toggleBtn.addEventListener("click", () => {
      const systemScheme = darkQuery.matches ? "dark" : "light";
      const currentScheme = getStoredScheme() ?? systemScheme;
      const targetScheme = currentScheme === "dark" ? "light" : "dark";

      try {
        if (targetScheme === systemScheme) {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, targetScheme);
        }
      } catch {
        // Storage unavailable; still apply the override for this session.
      }

      applyScheme(targetScheme === systemScheme ? null : targetScheme);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(event.newValue);
    }
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
