// ==========================================================
// MAIN.JS: small behaviors shared by every page
// ==========================================================

// Tell the CSS that JavaScript is running (the .reveal animation depends on this)
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

  // ----- 1. Mobile menu: show/hide the links when "Menu" is tapped -----
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  // ----- 2. Highlight the link for the page you're on -----
  // "/" means the home page, so treat it as index.html
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  // ----- 3. Fade elements in as they scroll into view -----
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate once, then stop watching
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // ----- 4. Keep the footer year current automatically -----
  document.getElementById("year").textContent = new Date().getFullYear();
});