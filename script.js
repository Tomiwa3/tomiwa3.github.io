// Toggle the mobile navigation menu and sync aria-expanded.
function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;
  const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

// Pre-select the matching package option when clicking a package CTA.
function setupPackageLinks() {
  const select = document.querySelector("#package");
  if (!select) return;
  document.querySelectorAll("[data-package]").forEach((btn) => {
    btn.addEventListener("click", () => { select.value = btn.dataset.package || ""; });
  });
}

// Validate enquiry form fields and show a demo placeholder message.
function setupQuoteForm() {
  const form = document.querySelector("#quote-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;
  const show = (text, isError) => {
    status.textContent = text;
    status.classList.toggle("is-error", isError);
    status.hidden = false;
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const values = ["name", "business", "email", "package", "message"].map((k) => String(data.get(k) || "").trim());
    if (values.some((v) => !v)) {
      show("Please complete every field before sending your enquiry.", true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[2])) {
      show("Please enter a valid email address.", true);
      return;
    }
    show("Demo mode: your enquiry passed validation, but a live form endpoint is not connected yet. Please email baloguntomiwa625@gmail.com directly for now.", false);
    form.reset();
  });
}

setupMobileMenu();
setupPackageLinks();
setupQuoteForm();
