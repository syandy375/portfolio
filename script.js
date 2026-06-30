const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll('a[href^="#"]');
const scrollButtons = document.querySelectorAll("[data-scroll-target]");
const externalButtons = document.querySelectorAll("[data-external-url]");
const fadeElements = document.querySelectorAll(".section-fade");

function getHeaderOffset() {
  return header ? header.offsetHeight + 12 : 0;
}

function scrollToSection(selector) {
  const target = document.querySelector(selector);

  if (!target) {
    return;
  }

  const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
  window.scrollTo({
    top: targetPosition,
    behavior: "smooth"
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href || href === "#") {
      return;
    }

    event.preventDefault();
    scrollToSection(href);
  });
});

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scrollToSection(button.dataset.scrollTarget);
  });
});

externalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const url = button.dataset.externalUrl;

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });
});

if ("IntersectionObserver" in window) {
  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16
  });

  fadeElements.forEach((element) => fadeObserver.observe(element));
} else {
  fadeElements.forEach((element) => element.classList.add("is-visible"));
}
