/* Regavim – home page: animated counters + department tabs. */
(function () {
  "use strict";

  /* counters: 0 -> final value over ~2.6s on load (final value stays in the HTML for no-JS / reduced motion) */
  var counters = document.querySelectorAll("[data-count]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (counters.length && !reduce) {
    var start = null, duration = 2600;
    Array.prototype.forEach.call(counters, function (el) { el.textContent = "0"; });
    var tick = function (t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      Array.prototype.forEach.call(counters, function (el) {
        var n = parseInt(el.getAttribute("data-count"), 10);
        el.textContent = Math.round(n * eased).toLocaleString("en-US");
      });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* department tabs: the panel title follows the selected tab (data-title) */
  var tabs = document.querySelectorAll("[data-dept-tab]");
  var title = document.querySelector("[data-dept-title]");
  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener("click", function () {
      Array.prototype.forEach.call(tabs, function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (title) title.textContent = tab.getAttribute("data-title");
    });
  });
})();
