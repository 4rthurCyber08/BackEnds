// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
	const isOpen = navLinks.classList.toggle("active");
	menuToggle.setAttribute("aria-expanded", isOpen);
	menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile navigation after selecting a link
document.querySelectorAll("#navLinks a").forEach(link => {
	link.addEventListener("click", () => {
		navLinks.classList.remove("active");
		menuToggle.setAttribute("aria-expanded", "false");
		menuToggle.textContent = "☰";
	});
});

// Current year
document.getElementById("year").textContent =
	new Date().getFullYear();

// Contact form demonstration
document.getElementById("contactForm").addEventListener("submit", (event) => {
	event.preventDefault();

	const formNote = document.getElementById("formNote");

	formNote.textContent =
		"Thank you for your interest! The form is currently a frontend demo. Please configure a backend or email service to receive inquiries.";

	formNote.style.color = "#d65b35";
});