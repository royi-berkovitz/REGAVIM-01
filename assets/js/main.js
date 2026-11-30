/* Regavim – shared behaviour: header (compact on scroll, burger menu), language buttons. */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  if (!header) return;

  /* compact header on scroll (hysteresis avoids flicker when the header height changes) */
  var compact = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var next = compact ? y > 20 : y > 90;
    if (next !== compact) {
      compact = next;
      header.classList.toggle("is-compact", compact);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* burger menu (below 1300px) */
  var burger = header.querySelector("[data-menu-toggle]");
  var menu = document.getElementById("mobileMenu");
  var wide = window.matchMedia("(min-width: 1300px)");

  function setMenu(open) {
    if (!burger || !menu) return;
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    header.classList.toggle("is-menu-open", open);
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(menu.hidden); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
    });
    var onWide = function () { if (wide.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* language buttons – visual state only (no translation is wired yet) */
  var langButtons = document.querySelectorAll("[data-lang]");
  Array.prototype.forEach.call(langButtons, function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      Array.prototype.forEach.call(langButtons, function (b) {
        var on = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  });
})();
