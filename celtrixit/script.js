
const API_BASE_URL = "http://192.168.102.100:5431";


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close mobile navigation after selecting a link
    document.querySelectorAll("#navLinks a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


// Current year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// User registration
const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    // Use the existing registration note, if present.
    const registrationNote =
        registrationForm.querySelector(".registration-note") ||
        document.createElement("p");

    if (!registrationNote.isConnected) {
        registrationNote.className = "registration-note";
        registrationNote.setAttribute("role", "status");

        registrationForm.appendChild(registrationNote);
    }

    registrationNote.setAttribute("role", "status");
    registrationNote.setAttribute("aria-live", "polite");

    const submitButton = registrationForm.querySelector(
        'button[type="submit"]'
    );

    registrationForm.addEventListener("submit", async (event) => {

        // Prevent the browser from reloading the page.
        event.preventDefault();

        // Check HTML form validation.
        if (!registrationForm.reportValidity()) {
            return;
        }

        // Retrieve registration form values.
        const username = document
            .getElementById("regUsername")
            .value.trim();

        const email = document
            .getElementById("regEmail")
            .value.trim();

        const first_name = document
            .getElementById("regFirstName")
            .value.trim();

        const last_name = document
            .getElementById("regLastName")
            .value.trim();

        const password = document
            .getElementById("regPassword")
            .value;

        // Prepare data to send to the API.
        const payload = {
            username,
            email,
            first_name,
            last_name,
            password
        };

        // Display registration status.
        registrationNote.textContent = "Creating your account...";
        registrationNote.style.color = "#697586";

        // Disable submit button while processing.
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Creating account...";
        }

        try {

            // Send registration data to the Node.js API.
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(payload)
            });

            // Safely read the API response.
            const result = await response.json().catch(() => ({}));

            // Check whether the API returned an error.
            if (!response.ok) {

                const message =
                    result.error ||
                    result.message ||
                    `Registration failed (HTTP ${response.status}).`;

                throw new Error(message);
            }

            // Registration successful.
            registrationNote.textContent =
                result.message || "Your account was created successfully.";

            registrationNote.style.color = "#199b6c";

            // Clear the registration form.
            registrationForm.reset();

        } catch (error) {

            // Display error in browser console.
            console.error("Registration request failed:", error);

            // Display error message to the user.
            registrationNote.textContent =
                error.message === "Failed to fetch"
                    ? "Could not reach the registration server. Check the API address, port, CORS configuration, and network connection."
                    : error.message || "Could not create your account. Please try again.";

            registrationNote.style.color = "#d65b35";

        } finally {

            // Re-enable submit button.
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Create Account →";
            }
        }
    });
}


// Contact form demonstration

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const formNote = document.getElementById("formNote");

        if (formNote) {
            formNote.textContent =
                "Thank you for your interest! The contact form is currently a frontend demo and is not connected to a backend.";

            formNote.style.color = "#d65b35";
        }
    });
}
