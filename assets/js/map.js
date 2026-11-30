/* Regavim – interactive districts map.
   Markup: [data-map] holds the variant images and the .map-pill links (data-region).
   Hovering/focusing a pill shows that district's variant; leaving restores data-default-region. */
(function () {
  "use strict";
  var maps = document.querySelectorAll("[data-map]");
  Array.prototype.forEach.call(maps, function (map) {
    function show(region) { map.setAttribute("data-region", region || ""); }
    function restore() { show(map.getAttribute("data-default-region") || ""); }
    restore();
    Array.prototype.forEach.call(map.querySelectorAll("[data-region-link]"), function (pill) {
      var region = pill.getAttribute("data-region-link");
      pill.addEventListener("mouseenter", function () { show(region); });
      pill.addEventListener("focus", function () { show(region); });
      pill.addEventListener("mouseleave", restore);
      pill.addEventListener("blur", restore);
    });
  });
})();
