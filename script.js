(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("primary-nav");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  // Theme initialization
  const savedTheme = localStorage.getItem("rm-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "light" ? "Dark mode" : "Light mode";
    }
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
    }
  }

  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      localStorage.setItem("rm-theme", next);
      applyTheme(next);
    });
  }

  // Mobile navigation
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  // Project category filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((other) => {
        other.setAttribute("aria-pressed", String(other === btn));
      });

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const visible = selected === "all" || categories.includes(selected);
        card.hidden = !visible;
      });
    });
  });

  // Copy email helper
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "rinsunamahani@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) {
          copyFeedback.textContent = "Copied rinsunamahani@gmail.com";
        }
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = "Email: " + email;
        }
      }
      window.setTimeout(() => {
        if (copyFeedback) {
          copyFeedback.textContent = "";
        }
      }, 3000);
    });
  }
})();
