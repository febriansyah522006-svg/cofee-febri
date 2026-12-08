document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka menu");
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("form[data-feedback]:not([data-gas-url])").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const feedback = form.querySelector(".form-feedback");
      if (feedback) feedback.textContent = form.dataset.feedback;
      form.reset();
    });
  });

  document.querySelectorAll("form[data-gas-url]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const endpoint = form.dataset.gasUrl.trim();
      const feedback = form.querySelector(".form-feedback");

      if (!endpoint) {
        event.preventDefault();
        if (feedback) feedback.textContent = "Form belum aktif. Admin perlu memasukkan URL deployment Google Apps Script.";
        return;
      }

      if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(endpoint)) {
        event.preventDefault();
        if (feedback) feedback.textContent = "URL Google Apps Script tidak valid.";
        return;
      }

      form.action = endpoint;
      if (feedback) feedback.textContent = "Mengirim pesan...";
    });
  });
});
