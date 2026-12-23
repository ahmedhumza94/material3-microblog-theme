/* Material 3 syntax highlighting for Micro.blog.
   Self-contained (no CDN): highlights plain <pre><code> blocks in the browser,
   and leaves Hugo/Chroma-highlighted blocks untouched (the theme CSS styles
   Chroma's classes with the same Material 3 token colors). */
(function () {
  "use strict";

  var KEYWORDS = new Set((
    // Kotlin / Java / Swift
    "fun val var class interface object companion data sealed enum annotation " +
    "import package return if else when for while do break continue try catch finally throw throws " +
    "public private protected internal open final abstract override suspend inline reified " +
    "init constructor this super null true false is as in out vararg lateinit by lazy " +
    "void static extends implements new instanceof switch case default synchronized volatile transient " +
    "func let guard defer protocol extension struct where throws async await actor " +
    // JavaScript / TypeScript
    "function const typeof delete void yield of static get set from export default " +
    "type namespace declare readonly keyof infer satisfies " +
    // Python
    "def lambda pass with elif except raise global nonlocal assert del print " +
    "None True False and or not " +
    // Go / Rust / C-like
    "go chan map range defer select fallthrough fn mut impl trait match pub use mod " +
    "int long short char double float bool unsigned signed struct union sizeof"
  ).split(/\s+/));

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function span(cls, text) {
    return '<span class="tok-' + cls + '">' + escapeHtml(text) + "</span>";
  }

  function detectLanguage(codeEl, text) {
    var m = (codeEl.className || "").match(/(?:language|lang)-([\w-]+)/) ||
            (codeEl.getAttribute && codeEl.getAttribute("data-lang"));
    if (m) return (typeof m === "string" ? m : m[1]).toLowerCase();
    if (/^\s*(<!DOCTYPE|<html|<head|<body|<div|<p[\s>])/i.test(text)) return "html";
    if (/\b(fun|val|println)\b/.test(text)) return "kotlin";
    if (/^\s*(def|from\s+\w+\s+import|import\s+\w+)\b/m.test(text) && /:\s*$/m.test(text)) return "python";
    if (/\b(const|let|function|=>|console\.log)\b/.test(text)) return "javascript";
    if (/[.#][\w-]+\s*\{[^}]*:/.test(text)) return "css";
    return "code";
  }

  function highlightHtml(text) {
    return text.replace(
      /(<!--[\s\S]*?-->)|(<!DOCTYPE[^>]*>)|(<\/?)([A-Za-z][\w-]*)((?:\s+[\w-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)(\s*\/?>)/gi,
      function (whole, comment, doctype, open, tag, attrs, close, offset, full) {
        // Text between tags is escaped by the caller path below; here we only
        // transform the matched markup itself.
        if (comment) return span("comment", comment);
        if (doctype) return span("keyword", doctype);
        var attrHtml = attrs.replace(
          /([\w-]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)?/g,
          function (a, name, eq, value) {
            return span("attr", name) + escapeHtml(eq) + (value ? span("string", value) : "");
          });
        return span("punct", open) + span("tag", tag) + attrHtml + span("punct", close);
      });
  }

  function highlightCode(text, lang) {
    var hashComments = /^(python|py|bash|sh|shell|ruby|rb|yaml|yml|toml)$/.test(lang);
    var comment = hashComments
      ? "(\\/\\/[^\\n]*|#[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)"
      : "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)";
    var re = new RegExp(
      comment +
      "|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)" +
      "|(@[A-Za-z_]\\w*)" +
      "|(#[0-9a-fA-F]{3,8}\\b)" +
      "|(--[\\w-]+)" +
      "|\\b(\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?[fFLuU]?(?:px|rem|em|%|s|ms)?)\\b" +
      "|([A-Za-z_][\\w-]*)(?=\\s*:)" +          // CSS property / label
      "|([A-Za-z_]\\w*)(?=\\s*\\()" +           // function call / declaration
      "|\\.([A-Za-z_]\\w*)(?![\\w]|\\s*\\()" +                   // property access
      "|\\b([A-Z][A-Za-z0-9_]*)\\b" +           // type name
      "|\\b([A-Za-z_]\\w*)\\b",                 // word (keyword check)
      "g");
    var out = "", last = 0, m;
    while ((m = re.exec(text)) !== null) {
      out += escapeHtml(text.slice(last, m.index));
      var g = m.slice(1);
      if (g[0]) out += span("comment", g[0]);
      else if (g[1]) out += span("string", g[1]);
      else if (g[2]) out += span("annotation", g[2]);
      else if (g[3]) out += span("number", g[3]);
      else if (g[4]) out += span("property", g[4]);
      else if (g[5]) out += span("number", g[5]);
      else if (g[6]) out += KEYWORDS.has(g[6]) ? span("keyword", g[6]) : span("property", g[6]);
      else if (g[7]) out += KEYWORDS.has(g[7]) ? span("keyword", g[7]) : span("function", g[7]);
      else if (g[8]) out += span("punct", ".") + span("property", g[8]);
      else if (g[9]) out += KEYWORDS.has(g[9]) ? span("keyword", g[9]) : span("type", g[9]);
      else if (g[10]) out += KEYWORDS.has(g[10]) ? span("keyword", g[10]) : escapeHtml(g[10]);
      last = m.index + m[0].length;
    }
    out += escapeHtml(text.slice(last));
    return out;
  }

  function highlight(text, lang) {
    if (lang === "html" || lang === "xml") {
      // Escape text nodes, highlight markup: split on tags first.
      var parts = text.split(/(<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/?[A-Za-z][^>]*>)/gi);
      return parts.map(function (part) {
        return /^</.test(part) ? highlightHtml(part) : escapeHtml(part);
      }).join("");
    }
    return highlightCode(text, lang);
  }

  function enhance() {
    document.querySelectorAll("pre").forEach(function (pre) {
      if (pre.closest(".code-block")) return;
      var code = pre.querySelector("code") || pre;
      var text = code.textContent.replace(/\n$/, "");
      var lang = detectLanguage(code, text);
      // Always re-highlight with our palette: Hugo/Chroma inline styles
      // (e.g. Monokai) would otherwise force a dark background in light mode.
      pre.removeAttribute("style");
      if (code !== pre) code.removeAttribute("style");
      code.innerHTML = highlight(text, lang);
      pre.classList.add("code-pre");

      var wrapper = document.createElement("div");
      wrapper.className = "code-block";
      var toolbar = document.createElement("div");
      toolbar.className = "code-toolbar";
      var label = document.createElement("span");
      label.className = "code-lang";
      label.textContent = lang;
      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-button";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code");
      button.addEventListener("click", function () {
        function done() {
          button.textContent = "Copied";
          setTimeout(function () { button.textContent = "Copy"; }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text; document.body.appendChild(ta);
          ta.select(); try { document.execCommand("copy"); } catch (e) {}
          ta.remove(); done();
        }
      });
      var actions = document.createElement("span");
      actions.className = "code-actions";

      var wrapBtn = document.createElement("button");
      wrapBtn.type = "button";
      wrapBtn.className = "copy-button wrap-button";
      function syncWrap() {
        var on = wrapper.classList.contains("wrap");
        wrapBtn.textContent = on ? "Wrap on" : "Wrap off";
        wrapBtn.setAttribute("aria-pressed", on ? "true" : "false");
      }
      try {
        var storedWrap = localStorage.getItem("m3-code-wrap-v2");
        if (storedWrap === "1" || (storedWrap === null && window.matchMedia("(max-width: 820px)").matches)) {
          wrapper.classList.add("wrap");
        }
      } catch (e) {}
      syncWrap();
      wrapBtn.addEventListener("click", function () {
        var on = wrapper.classList.toggle("wrap");
        try { localStorage.setItem("m3-code-wrap-v2", on ? "1" : "0"); } catch (e) {}
        document.querySelectorAll(".code-block").forEach(function (b) {
          b.classList.toggle("wrap", on);
          var wb = b.querySelector(".wrap-button");
          if (wb) {
            wb.textContent = on ? "Wrap on" : "Wrap off";
            wb.setAttribute("aria-pressed", on ? "true" : "false");
          }
        });
      });
      actions.appendChild(wrapBtn);

      var lineCount = text.split("\n").length;
      if (lineCount > 24) {
        wrapper.classList.add("collapsed");
        var expandBtn = document.createElement("button");
        expandBtn.type = "button";
        expandBtn.className = "copy-button expand-button";
        expandBtn.textContent = "Expand (" + lineCount + " lines)";
        expandBtn.setAttribute("aria-expanded", "false");
        expandBtn.addEventListener("click", function () {
          var collapsed = wrapper.classList.toggle("collapsed");
          expandBtn.textContent = collapsed ? "Expand (" + lineCount + " lines)" : "Collapse";
          expandBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
        });
        actions.appendChild(expandBtn);
      }

      actions.appendChild(button);
      toolbar.appendChild(label);
      toolbar.appendChild(actions);
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(toolbar);
      wrapper.appendChild(pre);
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", enhance);
    } else { enhance(); }
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { highlight: highlight, detectLanguage: detectLanguage };
  }
})();
