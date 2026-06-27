const headerEl = document.querySelector(".header");
const navToggleBtn = document.querySelector(".nav-toggle-btn");
const navLinks = document.querySelectorAll(".main-nav-link");

if (headerEl && navToggleBtn) {
  navToggleBtn.addEventListener("click", () => {
    const isOpen = headerEl.classList.toggle("nav-open");
    document.body.classList.toggle("nav-open", isOpen);
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
    navToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      headerEl.classList.remove("nav-open");
      document.body.classList.remove("nav-open");
      navToggleBtn.setAttribute("aria-expanded", "false");
      navToggleBtn.setAttribute("aria-label", "Open navigation");
    });
  });
}
