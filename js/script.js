
// ==============================
// TASK 11: ADVANCED JAVASCRIPT
// ==============================

// 1. Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☀️" : "🌙";

        localStorage.setItem("novaTheme", isDark ? "dark" : "light");
    });

    // Restore saved theme
    if (localStorage.getItem("novaTheme") === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }
}

// 2. Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".service-card, .portfolio-card, .pricing-card, .testimonial-card, .section-heading"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// 3. Back To Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 4. Sticky Navbar Shadow
const navbar = document.querySelector(".custom-navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
}

console.log("NovaTech interactive features loaded successfully!");

// ==============================
// TASK 13: CONTACT FORM VALIDATION
// ==============================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let error = "";

        if (!name || !email || !subject || !message) {
            error = "Please fill in all fields.";
        } else if (name.length < 2) {
            error = "Name must contain at least 2 characters.";
        } else if (!emailPattern.test(email)) {
            error = "Please enter a valid email address.";
        } else if (subject.length < 3) {
            error = "Subject must contain at least 3 characters.";
        } else if (message.length < 10) {
            error = "Message must contain at least 10 characters.";
        }

        if (error) {
            formMessage.textContent = error;
            formMessage.className = "form-message error";
            return;
        }

        formMessage.textContent =
            "Your form passed validation! This demo does not send messages yet.";

        formMessage.className = "form-message success";

        contactForm.reset();
    });
}

console.log("Contact form validation loaded!");
