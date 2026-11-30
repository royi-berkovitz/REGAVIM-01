/* Regavim – district page: fills the page from RG_CONTENT.districts using ?d=<key> (default: north). */
(function () {
  "use strict";
  var data = (window.RG_CONTENT || {}).districts || {};
  var m = location.search.match(/[?&]d=(\w+)/);
  var key = m && data[m[1]] ? m[1] : "north";
  var d = data[key];
  if (!d) return;

  document.title = d.name + " | רגבים";
  Array.prototype.forEach.call(document.querySelectorAll("[data-district-name]"), function (el) { el.textContent = d.name; });

  var text = document.querySelector("[data-district-text]");
  if (text) {
    text.textContent = "";
    d.text.forEach(function (line, i) {
      if (i) text.appendChild(document.createElement("br"));
      text.appendChild(document.createTextNode(line));
    });
  }
  var photo = document.querySelector("[data-district-photo]");
  if (photo) photo.setAttribute("src", d.photo);

  var map = document.querySelector("[data-map]");
  if (map) {
    map.setAttribute("data-default-region", key);
    map.setAttribute("data-region", key);
  }
})();
