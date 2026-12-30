/* ==========================================================================
   Ana's Bakery — Interactive Scripts
   No shopping cart: every bread click opens WhatsApp directly with a
   prefilled enquiry message for that specific bread.
   ========================================================================== */

(() => {
  "use strict";

  const WHATSAPP_PRIMARY = "233559768383";
  const WHATSAPP_SECONDARY = "233505067262";

  // 1. Sticky Header Scroll State + Animated Mobile Navigation Toggle
  const siteHeader = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector("#mobile-nav");

  function updateHeaderState() {
    if (!siteHeader) return;
    const scrolled = window.scrollY > 36 || (mobileNav && mobileNav.classList.contains("is-open"));
    siteHeader.classList.toggle("is-scrolled", Boolean(scrolled));
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  function setMenuOpen(open) {
    if (!navToggle || !mobileNav) return;
    mobileNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileNav.setAttribute("aria-hidden", String(!open));
    updateHeaderState();
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      setMenuOpen(!mobileNav.classList.contains("is-open"));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }

  // 2. Category Filtering for Breads
  const filterButtons = document.querySelectorAll("[data-filter]");
  const breadCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && breadCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        breadCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const show = filter === "all" || categories.includes(filter);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 3. Testimonial Carousel
  const slides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const prevBtn = document.querySelector("[data-carousel='prev']");
  const nextBtn = document.querySelector("[data-carousel='next']");
  let activeIndex = 0;

  function showSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeIndex);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIndex);
      dot.setAttribute("aria-current", i === activeIndex ? "true" : "false");
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(activeIndex + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

  // 4. Quick WhatsApp Enquiry Form (direct WhatsApp handoff)
  const enquiryForm = document.getElementById("whatsapp-enquiry-form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = (enquiryForm.querySelector("#enq-name")?.value || "").trim();
      const bread = enquiryForm.querySelector("#enq-bread")?.value || "Sugar Bread";
      const line = enquiryForm.querySelector("#enq-line")?.value || WHATSAPP_PRIMARY;
      const note = (enquiryForm.querySelector("#enq-note")?.value || "").trim();

      const targetNumber =
        line === WHATSAPP_SECONDARY ? WHATSAPP_SECONDARY : WHATSAPP_PRIMARY;

      const lines = [
        `Hello Ana's Bakery!`,
        name ? `My name is ${name}.` : null,
        `I would like to enquire about: ${bread}.`,
        note ? `Note: ${note}` : null,
        `Thank you!`,
      ].filter(Boolean);

      const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join(" "))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // 5. Dynamic Footer Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
