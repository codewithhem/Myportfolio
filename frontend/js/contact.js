/**
 * HEM SHUKLA - Full Stack Portfolio
 * Contact Form Controller & Modal Manager
 * Submits inquiries to the Express backend API (/api/contact)
 * with automatic fallback to mailto for pure static deployments.
 */

(function () {
  const initContact = () => {
    const modal = document.getElementById("nbk-contact-modal");
    const form = document.getElementById("nbk-contact-form");
    const openBtns = document.querySelectorAll(
      ".nbk-available-btn, [data-open-contact], a[href='#contact'], #about-still-reading a"
    );
    const closeBtn = document.getElementById("nbk-contact-close");
    const toast = document.getElementById("nbk-contact-toast");
    const submitBtn = document.getElementById("nbk-contact-submit");

    let toastTimer = null;
    const showToast = (message, isError = false) => {
      if (!toast) return;
      if (toastTimer) clearTimeout(toastTimer);
      toast.textContent = message;
      toast.className = `fixed bottom-6 right-6 z-[100001] px-5 py-3 rounded-xl backdrop-blur-xl border font-mono text-xs sm:text-sm tracking-wide shadow-2xl transition-all duration-300 transform translate-y-0 opacity-100 ${
        isError
          ? "bg-red-950/90 border-red-500/40 text-red-200"
          : "bg-[#0c0d18]/95 border-cyan-400/50 text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.3)]"
      }`;

      toastTimer = setTimeout(() => {
        toast.classList.add("translate-y-8", "opacity-0", "pointer-events-none");
      }, 5000);
    };

    const openModal = (e) => {
      if (e) e.preventDefault();
      if (!modal) return;
      modal.classList.remove("opacity-0", "pointer-events-none");
      modal.classList.add("opacity-100", "pointer-events-auto");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const firstInput = modal.querySelector("input");
      if (firstInput) firstInput.focus();
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.add("opacity-0", "pointer-events-none");
      modal.classList.remove("opacity-100", "pointer-events-auto");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    openBtns.forEach((btn) => {
      btn.addEventListener("click", openModal);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.classList.contains("pointer-events-none")) {
        closeModal();
      }
    });

    // Form Submission
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("contact-name");
        const emailInput = document.getElementById("contact-email");
        const subjectInput = document.getElementById("contact-subject");
        const messageInput = document.getElementById("contact-message");

        const payload = {
          name: nameInput ? nameInput.value.trim() : "",
          email: emailInput ? emailInput.value.trim() : "",
          subject: subjectInput ? subjectInput.value.trim() : "Portfolio Inquiry",
          message: messageInput ? messageInput.value.trim() : ""
        };

        if (!payload.name || !payload.email || !payload.message) {
          showToast("Please fill in all required fields.", true);
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = "<span>SENDING...</span>";
        }

        try {
          const apiBase = window.NBK_CONFIG?.api?.getBaseUrl?.() || "";
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 15000);

          const res = await fetch(`${apiBase}/api/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify(payload)
          });
          clearTimeout(timer);

          if (res.ok) {
            const data = await res.json();
            showToast(data.message || "Message sent successfully! Hem will reach out soon.");
            form.reset();
            closeModal();
          } else if (res.status === 400 || res.status === 429) {
            const errData = await res.json().catch(() => ({}));
            showToast(errData.error || "Please check your inputs or wait a moment.", true);
          } else {
            throw new Error(`Backend responded with ${res.status}`);
          }
        } catch (err) {
          console.warn("Backend API unavailable or timed out, opening direct mailto client:", err);
          // Fallback to mailto
          const mailtoUrl = `mailto:hemshukla46@gmail.com?subject=${encodeURIComponent(
            payload.subject + " - from " + payload.name
          )}&body=${encodeURIComponent(
            "Name: " + payload.name + "\nEmail: " + payload.email + "\n\nMessage:\n" + payload.message
          )}`;
          window.location.href = mailtoUrl;
          showToast("Opening your email client to complete message send.");
          form.reset();
          closeModal();
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = "<span>SEND MESSAGE</span>";
          }
        }
      });
    }

    // Expose helpers globally
    window.openContactModal = openModal;
    window.closeContactModal = closeModal;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContact);
  } else {
    initContact();
  }
})();
