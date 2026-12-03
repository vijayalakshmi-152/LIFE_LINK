
const contactForm = document.getElementById("contactForm");
const contactResponse = document.getElementById("contactResponse");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    contactResponse.textContent =
        "Thank you! Your message has been submitted successfully.";

    contactResponse.style.color = "green";
    contactResponse.style.fontWeight = "bold";
    contactResponse.style.textAlign = "center";

    contactForm.reset();
});
