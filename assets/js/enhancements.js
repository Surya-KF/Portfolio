(() => {
  // 1. Scroll progress bar & active navigation link tracking
  const header = document.getElementById("header");
  if (header) {
    const progressBar = document.createElement("div");
    progressBar.className = "header__progress";
    progressBar.setAttribute("aria-hidden", "true");
    header.appendChild(progressBar);

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  const navLinks = Array.from(document.querySelectorAll('.nav__menu a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === targetId);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // 2. Touch/click support for Hero portrait switch
  const heroFrame = document.querySelector(".hero__image-frame");
  if (heroFrame) {
    const hint = document.createElement("span");
    hint.className = "hero__swap-hint";
    hint.textContent = "Hover or tap to flip";
    heroFrame.appendChild(hint);

    heroFrame.addEventListener("click", () => {
      if (!heroFrame.classList.contains("hero__image-frame--switchable")) return;
      heroFrame.classList.toggle("is-flipped");
    });
  }

  // 3. Projects: Category filters + visual click-to-open-storyboard + intro launcher
  const projectsSection = document.getElementById("projects");
  const projectGrid = projectsSection?.querySelector(".project-grid");
  const projectCards = projectGrid ? Array.from(projectGrid.querySelectorAll(".project-card")) : [];

  const projectCategories = [
    ["all", "rag", "mcp"], // 01 TruthLens
    ["all", "rag"],        // 02 Multimodal RAG Chatbot
    ["all", "sql"],        // 03 Text-to-SQL Assistant
    ["all", "mcp", "sql"], // 04 Company Expense Tracker
    ["all", "rag"],        // 05 MediSaga
  ];

  const filterDefs = [
    { key: "all", label: "All projects", count: 5 },
    { key: "rag", label: "RAG & Multimodal", count: 3 },
    { key: "mcp", label: "MCP & Agents", count: 2 },
    { key: "sql", label: "SQL & Tooling", count: 2 },
  ];

  if (projectsSection && projectGrid && projectCards.length) {
    const introCopy = projectsSection.querySelector(".section-intro > p");
    if (introCopy) {
      const ctaWrap = document.createElement("div");
      ctaWrap.className = "projects__intro-actions";
      const storyLauncher = document.createElement("button");
      storyLauncher.type = "button";
      storyLauncher.className = "projects__story-cta";
      storyLauncher.innerHTML = '<i class="ri-slideshow-line"></i> Explore interactive storyboards';
      storyLauncher.addEventListener("click", () => {
        const firstTrigger = projectCards[0]?.querySelector(".storyboard-trigger");
        if (firstTrigger) firstTrigger.click();
      });
      ctaWrap.appendChild(storyLauncher);
      introCopy.insertAdjacentElement("afterend", ctaWrap);
    }

    const filterBar = document.createElement("div");
    filterBar.className = "project-filters";
    filterBar.setAttribute("role", "group");
    filterBar.setAttribute("aria-label", "Filter projects by category");

    filterBar.innerHTML = filterDefs
      .map(
        (item, idx) => `
          <button
            type="button"
            class="project-filter ${idx === 0 ? "is-active" : ""}"
            data-filter="${item.key}"
            aria-pressed="${idx === 0}"
          >
            ${item.label} <span class="project-filter__count">(${item.count})</span>
          </button>
        `
      )
      .join("");

    projectGrid.parentNode.insertBefore(filterBar, projectGrid);

    filterBar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      const key = btn.dataset.filter;

      filterBar.querySelectorAll(".project-filter").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-pressed", String(active));
      });

      projectGrid.classList.toggle("project-grid--filtered", key !== "all");
      projectCards.forEach((card, index) => {
        const cats = projectCategories[index] || ["all"];
        const visible = cats.includes(key);
        card.classList.toggle("is-hidden", !visible);
        if (visible) card.classList.add("is-visible");
      });
    });

    projectCards.forEach((card) => {
      const visual = card.querySelector(".project-card__visual");
      const trigger = card.querySelector(".storyboard-trigger");
      if (!visual || !trigger) return;

      visual.classList.add("project-card__visual--interactive");
      visual.setAttribute("tabindex", "0");
      visual.setAttribute("role", "button");
      const title = card.querySelector("h3")?.textContent || "project";
      visual.setAttribute("aria-label", `Open storyboard for ${title}`);

      const badge = document.createElement("span");
      badge.className = "project-card__visual-cta";
      badge.innerHTML = '<i class="ri-layout-grid-line"></i> Open storyboard';
      visual.appendChild(badge);

      visual.addEventListener("click", () => trigger.click());
      visual.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          trigger.click();
        }
      });
    });
  }

  // 4. Toolkit: Format dot-separated capabilities into crisp scannable chips
  document.querySelectorAll(".toolkit__grid > div > p").forEach((paragraph) => {
    const items = paragraph.textContent
      .split("·")
      .map((item) => item.trim())
      .filter(Boolean);
    if (!items.length) return;

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "toolkit__chips";
    items.forEach((skill) => {
      const chip = document.createElement("span");
      chip.className = "toolkit__chip";
      chip.textContent = skill;
      chipsWrap.appendChild(chip);
    });
    paragraph.replaceWith(chipsWrap);
  });

  // 5. Certifications: Collapsible secondary credentials (+8 more)
  const certSection = document.getElementById("certifications");
  const certMore = document.querySelector(".certification-more");
  if (certSection && certMore) {
    const extraCount = certMore.querySelectorAll(".certification-card").length;
    certMore.classList.add("is-collapsed");

    const toggleWrap = document.createElement("div");
    toggleWrap.className = "certifications__toggle-wrap";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "certifications__toggle";
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML = `<i class="ri-add-line"></i> View ${extraCount} more credentials`;

    toggleBtn.addEventListener("click", () => {
      const isCollapsed = certMore.classList.toggle("is-collapsed");
      const expanded = !isCollapsed;
      toggleBtn.setAttribute("aria-expanded", String(expanded));
      toggleBtn.innerHTML = expanded
        ? '<i class="ri-subtract-line"></i> Show top 6 credentials'
        : `<i class="ri-add-line"></i> View ${extraCount} more credentials`;

      if (expanded) {
        certMore.querySelectorAll(".certification-card").forEach((card) => {
          card.classList.add("is-visible");
        });
      }
    });

    toggleWrap.appendChild(toggleBtn);
    certSection.querySelector(".container")?.appendChild(toggleWrap);
  }

  // 6. Contact: Copy-email action & quick links + Footer Back to Top
  const contactInner = document.querySelector(".contact__inner");
  const emailButton = contactInner?.querySelector('a[href^="mailto:"]');
  if (contactInner && emailButton) {
    const actionsRow = document.createElement("div");
    actionsRow.className = "contact__actions";
    emailButton.parentNode.insertBefore(actionsRow, emailButton);
    actionsRow.appendChild(emailButton);

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "button button--copy";
    copyBtn.innerHTML = '<i class="ri-file-copy-line"></i> Copy email';

    copyBtn.addEventListener("click", async () => {
      const email = "suryakf04@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add("is-copied");
        copyBtn.innerHTML = '<i class="ri-check-line"></i> Copied!';
      } catch {
        copyBtn.innerHTML = '<i class="ri-mail-line"></i> suryakf04@gmail.com';
      }
      setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyBtn.innerHTML = '<i class="ri-file-copy-line"></i> Copy email';
      }, 2200);
    });
    actionsRow.appendChild(copyBtn);

    const quickLinks = document.createElement("div");
    quickLinks.className = "contact__quick-links";
    quickLinks.innerHTML = `
      <a href="https://github.com/Surya-KF" target="_blank" rel="noopener noreferrer"><i class="ri-github-line"></i> GitHub</a>
      <a href="https://www.linkedin.com/in/kf-surya/" target="_blank" rel="noopener noreferrer"><i class="ri-linkedin-line"></i> LinkedIn</a>
      <a href="https://wa.me/918848617208?text=Hello%20KF%20Surya" target="_blank" rel="noopener noreferrer"><i class="ri-whatsapp-line"></i> WhatsApp</a>
      <a href="assets/sept_resume/KF_SURYA_RESUME.pdf" target="_blank" rel="noopener noreferrer"><i class="ri-file-text-line"></i> Resume PDF</a>
    `;
    contactInner.appendChild(quickLinks);
  }

  const footerLinks = document.querySelector(".footer__links");
  if (footerLinks) {
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "footer__top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML = 'Top <i class="ri-arrow-up-line"></i>';
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    footerLinks.appendChild(topBtn);
  }
})();
