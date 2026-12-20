// Personal Portfolio Website

document.addEventListener("DOMContentLoaded", function () {

    // Automatically update the copyright year
    const yearElement = document.getElementById("year");
    yearElement.textContent = new Date().getFullYear();

    // Mobile navigation menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close mobile menu when a link is selected
    const navigationLinks = document.querySelectorAll("#navLinks a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

    // Dark mode functionality
    const themeToggle = document.getElementById("themeToggle");

    themeToggle.addEventListener("click", function () {
        const darkModeEnabled =
            document.body.classList.toggle("dark");

        themeToggle.setAttribute(
            "aria-pressed",
            String(darkModeEnabled)
        );

        themeToggle.textContent = darkModeEnabled
            ? "Switch to Light Mode"
            : "Toggle Dark Mode";
    });

    // Interactive project information
    const detailButtons = document.querySelectorAll(".details-btn");
    const projectDetails = document.getElementById("projectDetails");

    detailButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const information = button.getAttribute("data-details");

            projectDetails.textContent = information;
        });
    });

    // Contact form validation and feedback
    const contactForm = document.getElementById("contactForm");
    const formResponse = document.getElementById("formResponse");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formResponse.textContent =
                "Please complete all required fields.";
            return;
        }

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formResponse.textContent =
            "Thank you, " + name +
            "! Your message has been validated. " +
            "This demo form does not send emails.";

        contactForm.reset();
    });

});
