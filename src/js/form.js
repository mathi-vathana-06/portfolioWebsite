/* ==========================================================================
   Contact Form Validation & Interactive Submission State
   ========================================================================== */

export function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  const submitBtn = document.getElementById("contact-submit");
  const feedbackEl = document.getElementById("contact-feedback");

  const fields = [
    {
      input: nameInput,
      errorEl: document.getElementById("error-name"),
      validate: (val) =>
        val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).",
    },
    {
      input: emailInput,
      errorEl: document.getElementById("error-email"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ""
          : "Please enter a valid email address.",
    },
    {
      input: subjectInput,
      errorEl: document.getElementById("error-subject"),
      validate: (val) =>
        val.trim().length >= 3 ? "" : "Please enter a brief subject.",
    },
    {
      input: messageInput,
      errorEl: document.getElementById("error-message"),
      validate: (val) =>
        val.trim().length >= 10
          ? ""
          : "Please write a message of at least 10 characters.",
    },
  ];

  function showFieldError(field, message) {
    if (!field.input || !field.errorEl) return;
    field.errorEl.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  }

  fields.forEach((field) => {
    field.input?.addEventListener("input", () => {
      if (field.errorEl?.textContent) {
        const msg = field.validate(field.input.value);
        showFieldError(field, msg);
      }
      if (feedbackEl) {
        feedbackEl.textContent = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let hasError = false;
    fields.forEach((field) => {
      const msg = field.validate(field.input?.value ?? "");
      showFieldError(field, msg);
      if (msg) hasError = true;
    });

    if (hasError) {
      const firstInvalid = fields.find((f) => f.errorEl?.textContent);
      firstInvalid?.input?.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.innerHTML;
      submitBtn.textContent = "Sending Message...";
    }

    window.setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitBtn.dataset.originalText || "Send Message";
        window.lucide?.createIcons();
      }
      if (feedbackEl) {
        feedbackEl.textContent =
          "Thank you! Your message has been validated and prepared for Mathivathana S.";
      }
    }, 450);
  });
}
