// 0. Responsive Hamburger Navigation
const navbar = document.querySelector(".navbar");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

const setMenuOpen = (isOpen, { restoreFocus = false } = {}) => {
  if (!navbar || !navToggle || !navMenu) return;
  navbar.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  if (!isOpen && restoreFocus) {
    navToggle.focus();
  }
};

if (navbar && navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  navMenu.querySelectorAll(".nav-links a, .nav-cta").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbar.classList.contains("nav-open")) {
      const focusInsideMenu = navMenu.contains(document.activeElement);
      setMenuOpen(false, { restoreFocus: focusInsideMenu || document.activeElement === navToggle });
    }
  });

  document.addEventListener("click", (event) => {
    if (navbar.classList.contains("nav-open") && !navbar.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  navbar.addEventListener("focusout", (event) => {
    if (
      navbar.classList.contains("nav-open") &&
      event.relatedTarget &&
      !navbar.contains(event.relatedTarget)
    ) {
      setMenuOpen(false);
    }
  });

  const desktopMedia = window.matchMedia("(min-width: 1011px)");
  const handleBreakpointChange = (e) => {
    if (e.matches && navbar.classList.contains("nav-open")) {
      setMenuOpen(false);
    }
  };
  if (typeof desktopMedia.addEventListener === "function") {
    desktopMedia.addEventListener("change", handleBreakpointChange);
  } else if (typeof desktopMedia.addListener === "function") {
    desktopMedia.addListener(handleBreakpointChange);
  }
}

// 1. Site Search bar in the navigation bar
const searchForm = document.getElementById("site-search-form");
const searchInput = document.getElementById("site-search-input");
const searchResults = document.getElementById("search-results");

const siteIndex = [
  {
    title: "AroraMedia — AI-Powered Digital Solutions Studio",
    info: "Turning Artificial Intelligence into Real Business Solutions through AI websites, automation, video, and GEO.",
    url: "index.html"
  },
  {
    title: "AI Website Development",
    info: "Handcrafting responsive websites using Antigravity, Lovable, HTML, CSS, and JavaScript.",
    url: "services.html"
  },
  {
    title: "AI Automation & Workflows",
    info: "Practical prompting, research, and everyday task automation workflows for students and small businesses.",
    url: "services.html"
  },
  {
    title: "AI Video Production (BE10X)",
    info: "Creating AI-generated videos and visual content with Google Flow and Google Vids.",
    url: "services.html"
  },
  {
    title: "GEO (Generative Engine Optimization)",
    info: "Optimizing content and brand visibility for AI search engines and assistants.",
    url: "services.html"
  },
  {
    title: "AI-Powered Marketing Solutions",
    info: "AI-assisted content messaging, landing page copy frameworks, and campaign ideation.",
    url: "index.html#services"
  },
  {
    title: "Featured Projects — Google Flow Video, AI Automation & AroraMedia",
    info: "Personal website build, Google Flow video exercises, and AI automation workflow demos.",
    url: "index.html#projects"
  },
  {
    title: "Technologies — ChatGPT, Gemini, Claude, Copilot, Google Flow, n8n, Make",
    info: "Tools regularly used and automation platforms currently being explored.",
    url: "index.html#technologies"
  },
  {
    title: "Skills & Tools — AI, Commerce & Productivity",
    info: "ChatGPT, Gemini, Claude, Google Flow, Google Vids, Antigravity, Lovable, B.Com @ GNDU USFS.",
    url: "skills.html"
  },
  {
    title: "My Story — Shiv Arora, BE10X & Clappingo",
    info: "B.Com student at GNDU USFS continuously upskilling in AI, business workflows, and communication.",
    url: "about.html"
  },
  {
    title: "Connect & Collaborate",
    info: "Reach out about AI creative design, handcrafted web builds, or business projects.",
    url: "contact.html"
  }
];

if (searchForm && searchResults) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    setMenuOpen(false);

    const matches = siteIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.info.toLowerCase().includes(query)
    );

    searchResults.hidden = false;
    const header = `
      <div class="search-results-header">
        <strong>Search results for "${searchInput.value.trim()}"</strong>
        <button type="button" id="close-search" class="search-close">Close</button>
      </div>
    `;

    if (matches.length > 0) {
      const itemsHtml = matches
        .map(
          (m) => `
          <a href="${m.url}" class="search-result-item">
            <strong>${m.title}</strong>
            <span>${m.info}</span>
          </a>`
        )
        .join("");
      searchResults.innerHTML = header + itemsHtml;
    } else {
      searchResults.innerHTML =
        header +
        `<p style="color:#737373;">No matches found. Try searching for <em>AI</em>, <em>Video</em>, <em>BE10X</em>, <em>Antigravity</em>, or <em>Commerce</em>.</p>`;
    }

    document.getElementById("close-search").addEventListener("click", () => {
      searchResults.hidden = true;
    });
  });
}

// 2. Gently rotate and float the 3D AroraMedia Logo as you scroll (respects reduced-motion)
const logo3d = document.getElementById("logo-3d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (logo3d && !prefersReducedMotion) {
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const rotateX = -12 + scrollY * 0.18;
    const rotateY = 22 + scrollY * 0.35;
    const rotateZ = scrollY * 0.12;
    const moveY = Math.sin(scrollY * 0.004) * 20;

    logo3d.style.transform = `translateY(${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
  });
}

// 3. Interactive Learning Philosophy buttons on the Home page
const topicButtons = document.querySelectorAll(".tag-btn");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailTools = document.getElementById("detail-tools");

const topicDetails = {
  ai: {
    title: "Artificial Intelligence",
    desc: "Practicing structured prompting, research, and everyday problem-solving to work smarter and faster.",
    tools: "ChatGPT, Gemini, Claude"
  },
  video: {
    title: "AI Creative Design",
    desc: "Learned through BE10X—actively creating AI-generated videos and visual content for storytelling and projects.",
    tools: "Google Flow, Google Vids"
  },
  web: {
    title: "AI Digital Craftsmanship",
    desc: "Designing and handcrafting real, responsive websites from scratch with AI coding assistants.",
    tools: "Antigravity, Lovable, HTML, CSS, JavaScript"
  },
  study: {
    title: "B.Com Study Workflows",
    desc: "Building faster study, research, and note-taking workflows to learn commerce concepts more effectively at GNDU USFS.",
    tools: "ChatGPT, Gemini, Claude"
  },
  business: {
    title: "Business Applications of AI",
    desc: "Connecting commerce fundamentals with AI automation to solve practical, real-world business problems.",
    tools: "AI Workflows & Productivity Systems"
  },
  digital: {
    title: "Continuous Upskilling",
    desc: "Continuously upgrading my AI, business workflow, and communication skills and sharing daily takeaways.",
    tools: "BE10X, Clappingo, LinkedIn"
  }
};

if (topicButtons.length > 0 && detailTitle) {
  topicButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      topicButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const data = topicDetails[btn.dataset.topic];
      if (data) {
        detailTitle.textContent = data.title;
        detailDesc.textContent = data.desc;
        detailTools.innerHTML = `<strong>Tools &amp; Platforms:</strong> ${data.tools}`;
      }
    });
  });
}

// 4. Accessible FAQ Accordion on Homepage
const faqButtons = document.querySelectorAll(".faq-question");
if (faqButtons.length > 0) {
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const targetId = btn.getAttribute("aria-controls");
      const answer = targetId ? document.getElementById(targetId) : null;

      // Collapse other items for clean reading
      faqButtons.forEach((otherBtn) => {
        otherBtn.setAttribute("aria-expanded", "false");
        const otherId = otherBtn.getAttribute("aria-controls");
        const otherAns = otherId ? document.getElementById(otherId) : null;
        if (otherAns) otherAns.hidden = true;
      });

      if (!isExpanded && answer) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

// 5. Connect / Formspree form handling (preserves existing endpoint)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const contactStatus = document.getElementById("contact-status");
  const contactName = document.getElementById("contact-name");
  const serviceType = document.getElementById("service-type");

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = contactForm.querySelector('button[type="submit"]');
    const name = contactName ? contactName.value.trim() : "";
    const topic = serviceType ? serviceType.value : "";

    button.disabled = true;
    button.textContent = "Sending...";
    if (contactStatus) {
      contactStatus.textContent = "Sending your message...";
    }

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        if (contactStatus) {
          contactStatus.textContent = name
            ? `Thanks, ${name}! Your inquiry${topic ? ` for "${topic}"` : ""} has been sent.`
            : "Your message has been sent successfully!";
        }
        contactForm.reset();
      } else if (contactStatus) {
        contactStatus.textContent = "Unable to send your message. Please try again.";
      }
    } catch (error) {
      if (contactStatus) {
        contactStatus.textContent = "Network error. Please check your connection and try again.";
      }
    } finally {
      button.disabled = false;
      button.textContent = "Send Message";
    }
  });
}
