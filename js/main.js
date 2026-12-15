/* Afro Fusion Restaurant — sample concept site. Minimal vanilla JS, no inline handlers. */
(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && window.matchMedia("(max-width: 899px)").matches) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  // Highlight today's row in the hours table (restaurant local time: America/New_York)
  var hours = {
    0: "11:30 AM – 9:30 PM",
    1: "Closed",
    2: "11:30 AM – 9:30 PM",
    3: "11:30 AM – 9:30 PM",
    4: "11:30 AM – 9:30 PM",
    5: "11:30 AM – 10:00 PM",
    6: "11:30 AM – 10:00 PM"
  };
  var names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var day;
  try {
    var short = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/New_York" }).format(new Date());
    day = names.indexOf(short);
  } catch (e) {
    day = new Date().getDay();
  }
  if (day >= 0) {
    var row = document.querySelector('.hours tr[data-day="' + day + '"]');
    if (row) {
      row.classList.add("is-today");
      row.setAttribute("aria-current", "date");
    }
    var today = document.getElementById("today-hours");
    if (today) {
      today.textContent = hours[day] === "Closed" ? "Closed today (Monday)" : hours[day];
    }
  }
})();
