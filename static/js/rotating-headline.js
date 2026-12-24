// Rotating hero headline, adapted from pawelkarniej.com's mechanism.
(function () {
  var phrases = [
    { line: "Building great customer experiences", emphasis: "from the Space City." },
    { line: "Creating websites that are", emphasis: "easy to use." },
    { line: "Architecting resilient", emphasis: "apps and systems." }
  ];
  var phrase = document.querySelector(".phrase");
  var headline = document.querySelector(".hero h1");
  var controls = document.querySelector(".headline-controls");
  if (!phrase || !controls) return;
  var lineEl = phrase.querySelector(".phrase-line");
  var emphasisEl = phrase.querySelector(".phrase-emphasis");
  var bars = Array.prototype.slice.call(controls.querySelectorAll("[data-phrase]"));
  var toggle = controls.querySelector(".headline-toggle");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var index = 0;
  var playing = !reduced.matches;
  var timer = null;
  var PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z"/></svg>';

  // Reserve the tallest phrase's height; CSS bottom-aligns the phrase in it,
  // so the emphasized line and controls never move between phrases.
  function fitHeight() {
    if (!headline) return;
    var pad = parseFloat(window.getComputedStyle(headline).paddingBottom) || 0;
    headline.style.height = "auto";
    var max = 0;
    phrases.forEach(function (p) {
      lineEl.textContent = p.line;
      emphasisEl.textContent = p.emphasis;
      max = Math.max(max, phrase.offsetHeight);
    });
    lineEl.textContent = phrases[index].line;
    emphasisEl.textContent = phrases[index].emphasis;
    headline.style.height = (max + pad) + "px";
  }
  function render() {
    lineEl.textContent = phrases[index].line;
    emphasisEl.textContent = phrases[index].emphasis;
    bars.forEach(function (bar, i) {
      bar.setAttribute("aria-pressed", i === index ? "true" : "false");
    });
    controls.setAttribute("data-playing", playing ? "true" : "false");
    toggle.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    toggle.setAttribute("aria-label", playing ? "Pause headlines" : "Play headlines");
    // Restart the lift entrance animation.
    phrase.classList.remove("phrase-enter");
    void phrase.offsetWidth;
    phrase.classList.add("phrase-enter");
    // Restart the underline draw from scratch on every phrase change.
    var path = phrase.querySelector(".scribble path");
    if (path) {
      path.getAnimations().forEach(function (a) { a.cancel(); });
      if (!reduced.matches && path.animate) {
        path.animate(
          [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }],
          { duration: 640, delay: 340, easing: "cubic-bezier(.44,0,.25,1)", fill: "both" }
        );
      }
    }
    fitHeight();
  }
  function stopTimer() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  function startTimer() {
    stopTimer();
    if (!playing) return;
    timer = window.setInterval(function () {
      if (document.hidden) return;
      index = (index + 1) % phrases.length;
      render();
    }, 5500);
  }
  bars.forEach(function (bar, i) {
    bar.addEventListener("click", function () {
      index = i;
      playing = false;
      render();
      startTimer();
    });
  });
  toggle.addEventListener("click", function () {
    playing = !playing;
    render();
    startTimer();
  });
  if (reduced.addEventListener) {
    reduced.addEventListener("change", function () {
      if (reduced.matches) { playing = false; render(); startTimer(); }
    });
  }
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(fitHeight, 120);
  });
  if (window.MutationObserver) {
    new MutationObserver(function () {
      fitHeight();
      window.setTimeout(fitHeight, 320);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeight);
  fitHeight();
  render();
  startTimer();
})();
