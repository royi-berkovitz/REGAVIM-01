/* Regavim – department page: fills the page from RG_CONTENT.departments using ?d=<key> (default: field).
   The field department shows the map composition; the others show a media block. */
(function () {
  "use strict";
  var data = (window.RG_CONTENT || {}).departments || {};
  var m = location.search.match(/[?&]d=(\w+)/);
  var key = m && data[m[1]] ? m[1] : "field";
  var d = data[key];
  if (!d) return;

  document.title = d.name + " | רגבים";
  Array.prototype.forEach.call(document.querySelectorAll("[data-dept-name]"), function (el) { el.textContent = d.name; });
  Array.prototype.forEach.call(document.querySelectorAll("[data-dept-donate-title]"), function (el) { el.textContent = "תרומה ל" + d.name; });
  Array.prototype.forEach.call(document.querySelectorAll("[data-dept-donate-link]"), function (el) { el.setAttribute("href", "donate.html?d=" + key); });

  var text = document.querySelector("[data-dept-text]");
  if (text) {
    text.textContent = "";
    d.text.forEach(function (para) {
      var p = document.createElement("p");
      p.className = "body-text body-text--tight";
      p.textContent = para;
      text.appendChild(p);
    });
  }

  var isField = key === "field";
  var map = document.querySelector("[data-map-block]");
  var media = document.querySelector("[data-media-block]");
  var textCol = document.querySelector("[data-dept-col]");
  if (map) map.hidden = !isField;
  if (media) media.hidden = isField;
  if (textCol) textCol.classList.toggle("is-narrow", isField);
  var img = document.querySelector("[data-dept-image]");
  if (img) img.setAttribute("src", d.image);
})();
