/* =====================================================================
   American Christianity: Six Historical Considerations
   Minimal progressive-enhancement script.
   - Mobile navigation toggle
   - Marks the current page's nav link with aria-current
   No frameworks, no tracking, no animation gimmicks.
   ===================================================================== */
(function () {
  "use strict";

  // ---- Mobile navigation toggle -------------------------------------
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close menu when a link is chosen (mobile)
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); }
    });
  }

  // ---- Highlight current page in nav --------------------------------
  var path = window.location.pathname.split("/").pop() || "index.html";
  var navAnchors = document.querySelectorAll(".nav-links a");
  navAnchors.forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });
})();
