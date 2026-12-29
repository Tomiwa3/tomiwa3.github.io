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

// Validate fields and submit enquiries live to Web3Forms.
function setupQuoteForm() {
  const form = document.querySelector("#quote-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;
  const submitBtn = form.querySelector('button[type="submit"]');
  const show = (text, isError) => { status.textContent = text; status.classList.toggle("is-error", isError); status.hidden = false; };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const values = ["name", "business", "email", "package", "message"].map((k) => String(data.get(k) || "").trim());
    if (values.some((v) => !v)) return show("Please complete every field before sending your enquiry.", true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[2])) return show("Please enter a valid email address.", true);
    const label = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
    try {
        const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await res.json().catch(() => ({}));
      if (res.status === 200 && result.success === true) {
        show("Thanks — your enquiry has been sent. I will reply directly to your email.", false);
        form.reset();
      } else show(result.message || "Something went wrong sending your enquiry. Please email baloguntomiwa625@gmail.com directly.", true);
    } catch { show("Network error while sending. Please check your connection or email baloguntomiwa625@gmail.com directly.", true); }
    finally { if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = label; } }
  });
}

setupMobileMenu();
setupPackageLinks();
setupQuoteForm();
