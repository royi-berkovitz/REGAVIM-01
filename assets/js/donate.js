/* Regavim – donate page: fund tabs (?d=<key> preselects), fund panel, Peach iframe.
   Peach iframe URL: assets/js/config.js -> RG_CONFIG.peachIframeUrl. */
(function () {
  "use strict";
  var content = (window.RG_CONTENT || {}).funds || {};
  var config = window.RG_CONFIG || {};
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-fund]"));
  var img = document.querySelector("[data-fund-image]");
  var title = document.querySelector("[data-fund-title]");
  var what = document.querySelector("[data-fund-what]");
  var frame = document.querySelector("[data-pay-iframe]");
  var placeholder = document.querySelector("[data-pay-placeholder]");
  var fundName = document.querySelector("[data-pay-fund-name]");
  var fundKeyEl = document.querySelector("[data-pay-fund-key]");

  function select(key) {
    var f = content[key];
    if (!f) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-fund") === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-checked", on ? "true" : "false");
    });
    if (img) img.setAttribute("src", f.image);
    if (title) title.textContent = f.label;
    if (what) what.textContent = f.what;
    if (fundName) fundName.textContent = f.label;
    if (fundKeyEl) fundKeyEl.textContent = (config.peachFundParam || "fund") + "=" + key;
    var url = (config.peachIframeUrl || "").trim();
    if (url && frame) {
      var sep = url.indexOf("?") > -1 ? "&" : "?";
      frame.setAttribute("src", url + sep + encodeURIComponent(config.peachFundParam || "fund") + "=" + encodeURIComponent(key));
      frame.hidden = false;
      if (placeholder) placeholder.hidden = true;
    }
  }

  tabs.forEach(function (t) { t.addEventListener("click", function () { select(t.getAttribute("data-fund")); }); });
  var m = location.search.match(/[?&]d=(\w+)/);
  select(m && content[m[1]] ? m[1] : "general");
})();
