(function () {
  var btn = document.querySelector(".rail-toggle");
  if (!btn) return;
  function sync() {
    var expanded = document.documentElement.classList.contains("rail-expanded");
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    btn.setAttribute("aria-label", expanded ? "Collapse navigation" : "Expand navigation");
  }
  btn.addEventListener("click", function () {
    var expanded = document.documentElement.classList.toggle("rail-expanded");
    try { localStorage.setItem("m3-rail", expanded ? "expanded" : "collapsed"); } catch (e) {}
    sync();
  });
  sync();
})();
