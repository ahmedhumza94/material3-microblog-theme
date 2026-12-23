/* Site search — filters posts from the blog's JSON feed (/feed.json). */
(function () {
  var input = document.getElementById("site-search-input");
  var box = document.getElementById("site-search-results");
  var scroller = box ? (box.querySelector(".search-results-scroll") || box) : null;
  if (!input || !box) return;

  var posts = null;
  var loading = false;

  function load() {
    if (posts || loading) return;
    loading = true;
    fetch("/feed.json")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        posts = (data.items || []).map(function (item) {
          var text = item.content_text || "";
          if (!text && item.content_html) {
            var div = document.createElement("div");
            div.innerHTML = item.content_html;
            text = div.textContent || "";
          }
          return {
            title: item.title || text.trim().split(/\s+/).slice(0, 8).join(" ") + "…",
            text: text,
            url: item.url,
            date: item.date_published ? new Date(item.date_published) : null,
            tags: (item.tags || []).join(" ")
          };
        });
        render();
      })
      .catch(function () { posts = []; render(); });
  }

  function esc(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    var q = input.value.trim().toLowerCase();
    if (!q) { box.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
    if (!posts) {
      scroller.innerHTML = '<p class="search-note">Loading posts…</p>';
      box.hidden = false;
      return;
    }
    var terms = q.split(/\s+/);
    var hits = posts.filter(function (p) {
      var hay = (p.title + " " + p.text + " " + p.tags).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    }).slice(0, 8);

    if (!hits.length) {
      scroller.innerHTML = '<p class="search-note">No posts match “' + esc(input.value.trim()) + '”.</p>';
    } else {
      scroller.innerHTML = hits.map(function (p) {
        var idx = p.text.toLowerCase().indexOf(terms[0]);
        var snippet = idx >= 0
          ? "…" + p.text.slice(Math.max(0, idx - 40), idx + 80).trim() + "…"
          : p.text.slice(0, 110).trim() + "…";
        var date = p.date
          ? p.date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
          : "";
        return '<a class="search-hit" href="' + esc(p.url) + '">' +
          '<span class="search-hit-title">' + esc(p.title) + "</span>" +
          '<span class="search-hit-snippet">' + esc(snippet) + "</span>" +
          (date ? '<span class="search-hit-date">' + esc(date) + "</span>" : "") +
          "</a>";
      }).join("");
    }
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", function () { load(); render(); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { box.hidden = true; input.blur(); }
    if (e.key === "Enter") {
      var first = box.querySelector(".search-hit");
      if (first) window.location.href = first.href;
    }
  });
  document.addEventListener("click", function (e) {
    if (!box.contains(e.target) && e.target !== input) box.hidden = true;
  });

  var bottomSearch = document.querySelector(".bottom-search");
  if (bottomSearch) {
    bottomSearch.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      input.focus();
    });
  }
})();
