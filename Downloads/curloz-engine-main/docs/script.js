const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        siteNav.classList.toggle("is-open", !expanded);
    });
}

const setActiveLink = () => {
    let currentSection = null;

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140) {
            currentSection = section;
        }
    });

    navLinks.forEach((link) => {
        const isActive = currentSection && link.getAttribute("href") === `#${currentSection.id}`;
        link.classList.toggle("is-active", Boolean(isActive));
    });
};

document.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (!siteNav || !navToggle) {
            return;
        }

        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
    });
});
