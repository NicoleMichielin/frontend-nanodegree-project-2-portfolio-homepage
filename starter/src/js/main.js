(function () {
  "use strict";

  var header = document.getElementById("header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-nav");
  var navLinks = nav ? nav.querySelectorAll(".header__link") : [];
  var scrollThreshold = 24;

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > scrollThreshold);
  }

  function setNavOpen(isOpen) {
    if (!toggle || !nav) return;

    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    nav.classList.toggle("header__nav--open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  }

  function closeNav() {
    setNavOpen(false);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeNav();
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 48rem)").matches) {
        closeNav();
      }
    });
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
})();
