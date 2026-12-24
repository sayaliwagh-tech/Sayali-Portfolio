const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));


// ===== Premium Typing Effect =====
document.addEventListener("DOMContentLoaded", () => {
  const typingText = document.getElementById("typingText");

  if (!typingText) return;

  const roles = [
    "Data Analyst",
    "Python Developer",
    "AI/ML Enthusiast",
    "Data Scientist",
    "Generative AI Developer"
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      speed = 1500;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});




// ===== Animated Statistics Counter =====
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        counter.textContent = value.toLocaleString("en-IN");

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString("en-IN");
        }
      }

      requestAnimationFrame(updateCounter);
      observer.unobserve(counter);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));





// ===== Scroll Progress Indicator =====
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  scrollProgress.style.width = `${progress}%`;
});




// ===== Active Navigation Highlight =====
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const activeNavObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => activeNavObserver.observe(section));





// ===== Premium Glow Cursor - Fixed =====
document.addEventListener("DOMContentLoaded", () => {
  const cursorDot = document.getElementById("cursorDot");
  const cursorOutline = document.getElementById("cursorOutline");

  if (!cursorDot || !cursorOutline) return;

  document.addEventListener("mousemove", (event) => {
    const x = event.clientX;
    const y = event.clientY;

    cursorDot.style.left = x + "px";
    cursorDot.style.top = y + "px";

    cursorOutline.style.left = x + "px";
    cursorOutline.style.top = y + "px";
  });


  // Hide custom cursor when mouse leaves webpage
  document.addEventListener("mouseleave", () => {
    cursorDot.style.opacity = "0";
    cursorOutline.style.opacity = "0";
  });

  // Show custom cursor when mouse enters webpage
  document.addEventListener("mouseenter", () => {
    cursorDot.style.opacity = "1";
    cursorOutline.style.opacity = "1";
  });


  document.querySelectorAll("a, button, .skill-card, .project-card")
    .forEach(element => {
      element.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("hover");
      });

      element.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("hover");
      });
    });
});




// ===== LIGHT / DARK THEME TOGGLE =====

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const root = document.documentElement;

// Load saved theme or use dark mode by default
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

root.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);



