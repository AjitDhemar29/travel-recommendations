// Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close menu when a link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

// Set active navigation link based on current page
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

// Contact Form Validation and Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clear previous error messages
    clearErrors();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation flags
    let isValid = true;

    // Validate name
    if (name === "") {
      showError("name", "Full name is required");
      isValid = false;
    } else if (name.length < 2) {
      showError("name", "Name must be at least 2 characters");
      isValid = false;
    }

    // Validate email
    if (email === "") {
      showError("email", "Email is required");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("email", "Please enter a valid email address");
      isValid = false;
    }

    // Validate subject
    if (subject === "") {
      showError("subject", "Subject is required");
      isValid = false;
    } else if (subject.length < 5) {
      showError("subject", "Subject must be at least 5 characters");
      isValid = false;
    }

    // Validate message
    if (message === "") {
      showError("message", "Message is required");
      isValid = false;
    } else if (message.length < 10) {
      showError("message", "Message must be at least 10 characters");
      isValid = false;
    }

    // If all validations pass, submit the form
    if (isValid) {
      submitForm(name, email, subject, message);
    }
  });
}

// Helper function to validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Helper function to show error messages
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorElement = document.getElementById(fieldId + "Error");

  if (field && errorElement) {
    field.classList.add("error");
    errorElement.textContent = message;
    errorElement.classList.add("show");
  }
}

// Helper function to clear all error messages
function clearErrors() {
  document.querySelectorAll("input, textarea").forEach((field) => {
    field.classList.remove("error");
  });

  document.querySelectorAll(".error-message").forEach((error) => {
    error.textContent = "";
    error.classList.remove("show");
  });
}

// Helper function to submit the form
function submitForm(name, email, subject, message) {
  // Show success message
  const formMessage = document.getElementById("formMessage");

  if (formMessage) {
    formMessage.textContent = `Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon at ${email}.`;
    formMessage.classList.remove("error");
    formMessage.classList.add("success");

    // Reset the form
    contactForm.reset();

    // Log form data to console (in a real application, this would be sent to a server)
    console.log("Form Data Submitted:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);

    // Remove success message after 5 seconds
    setTimeout(() => {
      formMessage.classList.remove("success");
      formMessage.textContent = "";
    }, 5000);
  }
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all image cards and recommendation sections
document
  .querySelectorAll(
    ".image-card, .recommendation-section, .about-content, .contact-form-container",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
