// YourMCP: small progressive enhancements. The page works without this file.
(function () {
  "use strict";

  // Hero card: Claude Code -> Codex -> Gemini CLI -> "MCP is the modern way."
  // The HTML shows the last slide, so the card makes sense without JS.
  // With reduced motion it stays there.
  var rotator = document.querySelector("[data-rotator]");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (rotator && !still) {
    var slides = rotator.querySelectorAll(".rotator__slide");
    var times = [3200, 3200, 3200, 4800]; // ms per slide; the last one stays longer
    var leaveTime = 500; // a little longer than --dur-rotator-out in styles.css
    var current = slides.length - 1;
    var paused = false;

    var show = function (index) {
      var old = slides[current];
      old.classList.remove("is-active");
      old.classList.add("is-leaving");
      // Once it has left, reset it below the card (no transition) for next time.
      window.setTimeout(function () { old.classList.remove("is-leaving"); }, leaveTime);
      current = index;
      slides[current].classList.add("is-active");
    };

    var tick = function () {
      if (!paused && !document.hidden) show((current + 1) % slides.length);
      window.setTimeout(tick, times[current]);
    };

    rotator.addEventListener("mouseenter", function () { paused = true; });
    rotator.addEventListener("mouseleave", function () { paused = false; });

    show(0);
    window.setTimeout(tick, times[0]);
  }

  // Mobile nav toggle
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  var desktop = window.matchMedia("(min-width: 1024px)");

  function setOpen(open, returnFocus) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close after choosing a link
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  // Close on Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false, true);
    }
  });

  // Close on outside click
  document.addEventListener("click", function (event) {
    if (
      menu.classList.contains("is-open") &&
      !menu.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  // Reset when switching to the desktop layout
  desktop.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();
