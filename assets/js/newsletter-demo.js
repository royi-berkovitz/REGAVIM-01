/* Regavim – newsletter form DEMO behaviour (validation messages only).
   The form is a visual prototype; no data is sent. Remove this file when the
   real form (Contact Form 7) is integrated – the markup does not depend on it. */
(function () {
  "use strict";
  var form = document.getElementById("newsletterForm");
  if (!form) return;
  var email = form.querySelector('input[type="email"]');
  var consent = form.querySelector('input[type="checkbox"]');
  var error = form.querySelector("[data-form-error]");
  var submit = form.querySelector("[data-submit-label]");
  var idle = submit ? submit.textContent : "";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email.value || "").trim());
    var okConsent = consent.checked;
    if (!okEmail || !okConsent) {
      error.textContent = !okEmail && !okConsent
        ? "נא למלא כתובת מייל תקינה ולסמן את הצ'ק בוקס"
        : !okEmail ? "נא למלא כתובת מייל תקינה" : "נא לסמן את הצ'ק בוקס";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    email.value = "";
    if (submit) submit.textContent = "נרשמת, תודה!";
  });
  email.addEventListener("input", function () { if (submit) submit.textContent = idle; });
})();
