
const donorForm = document.getElementById("donorForm");
const message = document.getElementById("message");

donorForm.addEventListener("submit", function(event) {
    event.preventDefault();

    message.textContent = "Demo registration submitted successfully! Thank you for supporting LIFE LINK.";

    message.style.color = "green";
    message.style.textAlign = "center";

    donorForm.reset();
});
