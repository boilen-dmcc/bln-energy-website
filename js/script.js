/* ==========================================================================
   BLN Energy — Vanilla JS interactions
   Sticky nav, mobile menu, scroll reveal, counters, filters, forms.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Loader ---------- */
  const loader = document.querySelector(".loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("is-hidden"), 250);
    });
    // Fallback in case 'load' already fired
    setTimeout(() => loader.classList.add("is-hidden"), 1200);
  }

  /* ---------- Sticky navbar ---------- */
  const navbar = document.querySelector(".navbar");
  const isSubpage = document.body.classList.contains("subpage");
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40 || isSubpage) {
      navbar.classList.add("is-solid");
    } else {
      navbar.classList.remove("is-solid");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("is-open");
      links.classList.toggle("is-open");
      document.body.style.overflow = links.classList.contains("is-open") ? "hidden" : "";
    });
    links.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.classList.remove("is-open");
        links.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Active nav link by page ---------- */
  const currentPage = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const page = (link.getAttribute("data-page") || "").replace(".html", "");
    if (page === currentPage) link.classList.add("active");
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute("data-count"));
      const decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals"), 10) : 0;
      const duration = 1800;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = decimals ? value.toFixed(decimals) : Math.floor(value).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString();
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      const counterIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => counterIO.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- Project filters ---------- */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");
  if (filterTabs.length && projectCards.length) {
    const applyFilter = (filter) => {
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-shown", show);
      });
    };
    applyFilter("all");
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        filterTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        applyFilter(tab.getAttribute("data-filter"));
      });
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 600);
      },
      { passive: true }
    );
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Contact / careers apply forms (static site — no backend) ---------- */
  document.querySelectorAll("form[data-static-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const successBox = form.parentElement.querySelector(".form-success");
      const formData = new FormData(form);
      const subject = form.getAttribute("data-subject") || "Website Inquiry";
      const lines = [];
      formData.forEach((value, key) => {
        if (value) lines.push(`${key}: ${value}`);
      });
      const mailto = `mailto:info@blnenergy.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        lines.join("\n")
      )}`;
      window.location.href = mailto;
      if (successBox) successBox.classList.add("is-visible");
      form.reset();
    });
  });

  /* ---------- Current year in footer ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
