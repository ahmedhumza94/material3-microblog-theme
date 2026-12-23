/* Dark mode toggle — defaults to system preference, remembers explicit choice. */
(function () {
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  function effective() {
    var set = document.documentElement.dataset.theme;
    if (set) return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  btn.addEventListener("click", function () {
    var next = effective() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("m3-theme", next); } catch (e) {}
  });
})();
