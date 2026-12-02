(() => {
  const key = "charlesmillet-home-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference = "system";

  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The control still works for the current page when storage is unavailable.
  }

  const apply = () => {
    const dark = preference === "dark" || (preference === "system" && system.matches);
    root.dataset.homeTheme = dark ? "dark" : "light";
    themeColor.content = dark ? "#0b0b0e" : "#f6f5f2";
  };

  apply();
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector("#home-theme");
    control.value = preference;
    control.closest(".home-theme-control").hidden = false;
    control.addEventListener("change", () => {
      preference = control.value;
      apply();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the selected appearance for this page.
      }
    });
  });
})();
