const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "&times;" : "☰";
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = "☰";
    });
});


// Initialize EmailJS
emailjs.init({
    publicKey: "iSJN9ptv03eS65uaX"
});

// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        emailjs.sendForm(
            "service_h5f2vkh",
            "template_rnokscf",
            contactForm
        )
            .then(function () {
                alert("Message sent successfully!");
                contactForm.reset();
            })
            .catch(function (error) {
                console.error("EmailJS Error:", error);
                alert("Message could not be sent. Please try again.");
            })
            .finally(function () {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message ↗";
            });
    });
}
