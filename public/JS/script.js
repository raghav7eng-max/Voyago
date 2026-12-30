(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  const validateTrimmedField = (field) => {
    const trimmed = field.value.trim();
    const minLen = field.getAttribute('minlength');
    const maxLen = field.getAttribute('maxlength');

    field.setCustomValidity('');

    if (field.hasAttribute('required') && trimmed.length === 0) {
      field.setCustomValidity('This field cannot be empty.');
    } else if (minLen && trimmed.length > 0 && trimmed.length < Number(minLen)) {
      field.setCustomValidity(`Must be at least ${minLen} characters.`);
    } else if (maxLen && trimmed.length > Number(maxLen)) {
      field.setCustomValidity(`Must not exceed ${maxLen} characters.`);
    }
  };

  Array.from(forms).forEach((form) => {
    const textFields = form.querySelectorAll('input[type="text"], textarea');

    // Re-validate while typing so errors clear immediately once fixed
    textFields.forEach((field) => {
      field.addEventListener('input', () => validateTrimmedField(field));
    });

    form.addEventListener(
      'submit',
      (event) => {
        textFields.forEach((field) => validateTrimmedField(field));

        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        } else {
          // Strip leading/trailing spaces before submitting
          textFields.forEach((field) => {
            field.value = field.value.trim();
          });
        }

        form.classList.add('was-validated');
      },
      false
    );
  });
})();




  const asideLogo = document.getElementById('voyagoAsideLogo');
  if (asideLogo) {
    const triggerTakeoff = () => {
      asideLogo.classList.remove('is-flying');
      void asideLogo.offsetWidth; // restart animation cleanly
      asideLogo.classList.add('is-flying');
    };

    asideLogo.addEventListener('click', triggerTakeoff);
    asideLogo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerTakeoff();
      }
    });
  }



    const errCard = document.getElementById('voyagoErrCard');
  if (errCard) {
    // 1. Cursor spotlight on hero banner
    const errHero = document.getElementById('voyagoErrHero');
    if (errHero) {
      errHero.addEventListener('mousemove', (e) => {
        const rect = errHero.getBoundingClientRect();
        errHero.style.setProperty('--err-mx', `${e.clientX - rect.left}px`);
        errHero.style.setProperty('--err-my', `${e.clientY - rect.top}px`);
      });
    }

    // 2. Smooth status code roll-up counter
    const statusEl = document.getElementById('voyagoErrStatus');
    if (statusEl) {
      const target = Number(statusEl.dataset.status) || 500;
      const start = Math.max(100, target - 60);
      const duration = 500;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        statusEl.textContent = Math.round(start + (target - start) * eased);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    // 3. Interactive aircraft click-to-stabilise
    const planeBtn = document.getElementById('voyagoErrPlaneBtn');
    const hintEl = document.getElementById('voyagoErrHint');
    if (planeBtn) {
      const messages = [
        'Recalibrating flight path...',
        'Signal checked — try returning to listings.',
        'All set for a fresh route!'
      ];
      let clicks = 0;

      planeBtn.addEventListener('click', () => {
        planeBtn.classList.remove('is-stabilizing');
        void planeBtn.offsetWidth;
        planeBtn.classList.add('is-stabilizing');
        if (hintEl) {
          hintEl.textContent = messages[clicks % messages.length];
          clicks += 1;
        }
      });
    }

    // 4. Copy error details button
    const copyBtn = document.getElementById('voyagoErrCopyBtn');
    const copyText = document.getElementById('voyagoErrCopyText');
    if (copyBtn && copyText) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.copy || '');
          copyBtn.classList.add('is-copied');
          copyText.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            copyText.textContent = 'Copy';
          }, 1800);
        } catch {
          copyText.textContent = 'Copy failed';
        }
      });
    }

    // 5. Go Back & Try Again buttons
    const backBtn = document.getElementById('voyagoErrBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = '/listings';
        }
      });
    }

    const retryBtn = document.getElementById('voyagoErrRetryBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => window.location.reload());
    }
  }



  document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("psw");

  if (!toggleBtn || !passwordInput) return;

  toggleBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    toggleBtn.textContent = isPassword ? "Hide" : "Show";
    toggleBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll reveal
  const revealNodes = document.querySelectorAll(".vhm-reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vhm-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealNodes.forEach((node) => io.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("vhm-visible"));
  }

  // 2. Cursor spotlight inside dark hero shell
  const heroShell = document.getElementById("vhmHeroShell");
  if (heroShell) {
    heroShell.addEventListener("mousemove", (e) => {
      const rect = heroShell.getBoundingClientRect();
      heroShell.style.setProperty("--vhm-mx", `${e.clientX - rect.left}px`);
      heroShell.style.setProperty("--vhm-my", `${e.clientY - rect.top}px`);
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // 1. Show / Hide password toggle
  const passwordInput = document.getElementById("psw");
  const toggleBtn = document.getElementById("togglePassword");

  if (passwordInput && toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";
      toggleBtn.textContent = isHidden ? "Hide" : "Show";
      toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  }

  // 2. Interactive plane takeoff on emblem click
  const brandStage = document.getElementById("vlgBrandStage");
  if (brandStage) {
    const triggerTakeoff = () => {
      if (brandStage.classList.contains("vlg-flying")) return;
      brandStage.classList.add("vlg-flying");
      setTimeout(() => brandStage.classList.remove("vlg-flying"), 820);
    };

    brandStage.addEventListener("click", triggerTakeoff);
    brandStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerTakeoff();
      }
    });
  }

  // 3. Bootstrap client-side validation
  const forms = document.querySelectorAll(".vlg-form.needs-validation");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add("was-validated");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // 1. Show / Hide password toggle
  const passwordInput = document.getElementById("psw");
  const toggleBtn = document.getElementById("togglePassword");

  if (passwordInput && toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";
      toggleBtn.textContent = isHidden ? "Hide" : "Show";
      toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
  }

  // 2. Interactive plane takeoff on emblem click
  const brandStage = document.getElementById("vsgBrandStage");
  if (brandStage) {
    const triggerTakeoff = () => {
      if (brandStage.classList.contains("vsg-flying")) return;
      brandStage.classList.add("vsg-flying");
      setTimeout(() => brandStage.classList.remove("vsg-flying"), 820);
    };

    brandStage.addEventListener("click", triggerTakeoff);
    brandStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerTakeoff();
      }
    });
  }

  // 3. Bootstrap client-side validation
  const forms = document.querySelectorAll(".vsg-form.needs-validation");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add("was-validated");
    });
  });
});
