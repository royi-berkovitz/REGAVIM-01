/* Regavim – about page: goals cards (click to highlight). */
(function () {
  "use strict";
  var goals = document.querySelectorAll("[data-goal]");
  Array.prototype.forEach.call(goals, function (goal) {
    goal.addEventListener("click", function () {
      Array.prototype.forEach.call(goals, function (g) {
        var on = g === goal;
        g.classList.toggle("is-active", on);
        g.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  });
})();
