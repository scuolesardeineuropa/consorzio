document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".navigazione");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    var aperto = nav.classList.toggle("aperto");
    toggle.setAttribute("aria-expanded", aperto ? "true" : "false");
  });
});
