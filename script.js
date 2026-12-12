
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
    const isOpen = navbar.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
  document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const project = document.getElementById("project").value;
    const message = document.getElementById("message").value.trim();
    const whatsappMessage = "Hello Frassati Technologies!\\n\\nMy name is: " + name +
      "\\nMy email: " + email + "\\nWebsite type: " + project +
      "\\n\\nProject details:\\n" + message;
    const whatsappURL = "https://wa.me/2348165419557?text=" + encodeURIComponent(whatsappMessage);
    window.open(whatsappURL, "_blank", "noopener");
  });
}
const revealElements = document.querySelectorAll(".card,.section-heading,.content-grid,.contact-content");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealElements.forEach(element => { element.classList.add("reveal"); observer.observe(element); });
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}
