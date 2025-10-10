// script.js — handles navigation, theme toggle, contact form (EmailJS), and smooth scroll
document.addEventListener("DOMContentLoaded", () => {

  /* ========== MOBILE NAV ========== */
  const mobileToggle = document.getElementById("mobileToggle");
  const nav = document.querySelector(".nav");
  mobileToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });

  /* ========== SMOOTH SCROLL ========== */
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
      nav.classList.remove("show");
    });
  });

  /* ========== ACTIVE NAV LINK ON SCROLL ========== */
  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute("id");
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav a").forEach(a => a.classList.remove("active"));
        const activeLink = document.querySelector(`.nav a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add("active");
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));

  /* ========== YEAR FOOTER ========== */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ========== DARK/LIGHT THEME ========== */
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    themeToggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
  });

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  /* ========== PROJECT CARD CLICK OPEN LINK ========== */
  window.openLink = function (url) {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ========== EMAILJS CONTACT FORM ========== */
  // Initialize EmailJS with your actual public key
  emailjs.init("91le3rla__bFtTwMt");

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("⚠️ Please fill out all fields before submitting.");
        return;
      }

      const params = {
        from_name: name,
        from_email: email,
        message: message
      };

      // Use your confirmed EmailJS Service and Template IDs
      emailjs.send("service_5p39fxf", "template_0kbukz6", params)
        .then(response => {
          console.log("SUCCESS!", response.status, response.text);
          alert("✅ Message sent successfully! Thank you for reaching out.");
          contactForm.reset();
        })
        .catch(err => {
          console.error("FAILED...", err);
          alert("❌ Something went wrong. Please try again later.");
        });
    });
  }
});
