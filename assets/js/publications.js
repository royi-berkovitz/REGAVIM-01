/* Regavim – publications page: type/region checkboxes + free-text search filter the cards.
   Each card carries data-type and data-region; the content itself lives in the HTML. */
(function () {
  "use strict";
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-pub]"));
  var checks = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var search = document.querySelector("[data-search]");
  var empty = document.querySelector("[data-empty]");

  function apply() {
    var types = [], regions = [];
    checks.forEach(function (c) {
      if (!c.checked) return;
      (c.getAttribute("data-filter") === "type" ? types : regions).push(c.value);
    });
    var q = ((search && search.value) || "").trim();
    var shown = 0;
    cards.forEach(function (card) {
      var ok = (!types.length || types.indexOf(card.getAttribute("data-type")) > -1) &&
               (!regions.length || regions.indexOf(card.getAttribute("data-region")) > -1) &&
               (!q || (card.querySelector(".card__title").textContent + " " + card.querySelector(".card__text").textContent).indexOf(q) > -1);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }
  checks.forEach(function (c) { c.addEventListener("change", apply); });
  if (search) search.addEventListener("input", apply);
  apply();
})();
