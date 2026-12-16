/*
  PERSONALISE THIS FILE BEFORE PUBLISHING:
  1. Set PROFILE.name and PROFILE.email to your real details.
  2. Add your GitHub and LinkedIn profile URLs.
  3. Add the deployed website and repository URLs for each project.
  4. The contact form opens a pre-filled email draft. A backend/form service is
     needed if you want to receive submissions without the visitor's email app.
*/

const PROFILE = {
  name: "Ashley Sitima",
  email: "hello@yourdomain.com",
  socialLinks: {
    github: "",
    linkedin: ""
  }
};

const PROJECT_LINKS = {
  aurel: { live: "", github: "" },
  evergreen: { live: "", github: "" },
  daypetal: { live: "", github: "" },
  dashboard: { live: "", github: "" }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const toast = document.querySelector("#toast");
let toastTimer;

// Apply the name everywhere it appears.
document.querySelectorAll(".brand-name").forEach(element => {
  element.textContent = PROFILE.name.toUpperCase();
});
const footerName = document.querySelector("#footerName");
if (footerName) footerName.textContent = PROFILE.name.toUpperCase();
document.title = `Portfolio — ${PROFILE.name}`;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem("developer-portfolio-theme", theme);
  } catch (error) {
    // The page still works if browser storage is unavailable.
  }
  if (themeToggle) {
    const nextLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-label", nextLabel);
    themeToggle.setAttribute("title", nextLabel);
  }
}

try {
  const savedTheme = localStorage.getItem("developer-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
} catch (error) {
  // Keep the default light theme.
}

themeToggle?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function closeMenu() {
  mainNav?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav?.classList.toggle("is-open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  document.body.classList.toggle("menu-open", isOpen);
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});

// Project filters.
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll(".project-card")];
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

// Project links are configured above. Unconfigured links explain what to add.
const projectLinkMap = {
  "aurel-live": ["aurel", "live"],
  "aurel-github": ["aurel", "github"],
  "evergreen-live": ["evergreen", "live"],
  "evergreen-github": ["evergreen", "github"],
  "daypetal-live": ["daypetal", "live"],
  "daypetal-github": ["daypetal", "github"],
  "dashboard-live": ["dashboard", "live"],
  "dashboard-github": ["dashboard", "github"]
};

document.querySelectorAll("[data-project-link]").forEach(link => {
  const [project, type] = projectLinkMap[link.dataset.projectLink] || [];
  const url = project && type ? PROJECT_LINKS[project]?.[type] : "";
  if (url && /^https?:\/\//i.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#";
    link.classList.add("is-unconfigured");
    link.addEventListener("click", event => {
      event.preventDefault();
      const label = type === "live" ? "live website URL" : "GitHub repository URL";
      showToast(`Add the ${label} for ${project} in app.js.`);
    });
  }
});

// Social profiles.
document.querySelectorAll("[data-social-link]").forEach(link => {
  const url = PROFILE.socialLinks[link.dataset.socialLink];
  if (url && /^https?:\/\//i.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#";
    link.addEventListener("click", event => {
      event.preventDefault();
      showToast(`Add your ${link.dataset.socialLink} profile URL in app.js.`);
    });
  }
});

// Keep the displayed email and copy action in sync with PROFILE.email.
const emailLink = document.querySelector("#emailLink");
const copyEmailButton = document.querySelector("#copyEmail");
if (emailLink) {
  emailLink.href = `mailto:${PROFILE.email}`;
  emailLink.innerHTML = `${PROFILE.email} <span aria-hidden="true">↗</span>`;
}
copyEmailButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    showToast("Email address copied.");
  } catch (error) {
    showToast(`Your email address is ${PROFILE.email}`);
  }
});

// Static-site contact form: validate the fields and prepare an email draft.
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) {
    if (formStatus) formStatus.textContent = "Please complete all fields with a valid email address.";
    return;
  }
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const senderEmail = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\n${message}`);
  if (formStatus) formStatus.textContent = "Opening your email app with the message ready to send…";
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
});

// Scroll progress bar.
const progressBar = document.querySelector("#scrollProgress");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Reveal content as it enters the viewport, respecting reduced-motion settings.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Highlight the navigation item for the section currently in view.
const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.id;
      mainNav?.querySelectorAll("a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
