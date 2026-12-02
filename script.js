
// ==========================================
// MURUGAPERUMAL R - PORTFOLIO JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const header = document.getElementById("header");
  const navigation = document.getElementById("navigation");
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // CURRENT YEAR
  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  // MOBILE NAVIGATION
  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';

  });

  // CLOSE MENU AFTER CLICK
  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

  });

  // DARK / LIGHT THEME
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  function updateThemeIcon() {

    const isLight =
      document.body.classList.contains("light-theme");

    themeToggle.innerHTML = isLight
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';

  }

  updateThemeIcon();

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const theme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    localStorage.setItem("portfolio-theme", theme);

    updateThemeIcon();

  });

  // HEADER SCROLL EFFECT
  function handleScroll() {

    const scrollPosition = window.scrollY;

    header.classList.toggle("scrolled", scrollPosition > 40);

    backToTop.classList.toggle("show", scrollPosition > 400);

  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();

  // BACK TO TOP
  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

  // TYPING ANIMATION
  const typingText = document.getElementById("typingText");

  const roles = [
    "Frontend Developer",
    "Python Full Stack Developer",
    "Web Application Developer",
    "AI & Full Stack Enthusiast"
  ];

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

      typingText.textContent =
        currentRole.substring(0, characterIndex + 1);

      characterIndex++;

      if (characterIndex === currentRole.length) {

        deleting = true;

        setTimeout(typeEffect, 1500);

        return;
      }

    } else {

      typingText.textContent =
        currentRole.substring(0, characterIndex - 1);

      characterIndex--;

      if (characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

      }

    }

    setTimeout(typeEffect, deleting ? 45 : 85);

  }

  typeEffect();

  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observerInstance.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }

  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");

  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navLinks.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentId}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  // CONTACT FORM
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

      alert("Please complete all the fields.");

      return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

      alert("Please enter a valid email address.");

      return;

    }

    const recipient = "murugaperumal715@gmail.com";

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
      `Hello Murugaperumal,\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Message:\n${message}`
    );

    const mailtoLink =
      `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

  });

  // PROFILE IMAGE FALLBACK
  const profileImage = document.querySelector(".profile-image");

  profileImage.addEventListener("error", () => {

    profileImage.alt = "Profile image unavailable";

    console.error(
      "Profile image not found. Check assets/profile.webp"
    );

  });

});