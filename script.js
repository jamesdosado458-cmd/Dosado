// Change between dark and light mode
function changeTheme() {
    document.body.classList.toggle("light");
}

// Contact form interaction
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").textContent =
    "Thank you! Your message has been received in this demo.";

    this.reset();

});