
const requestForm = document.getElementById("requestForm");
const requestMessage = document.getElementById("requestMessage");

requestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    requestMessage.textContent =
        "Request Submitted Successfully! Thank you for using LIFE LINK.";

    requestMessage.style.color = "green";
    requestMessage.style.fontWeight = "bold";
    requestMessage.style.textAlign = "center";

    requestForm.reset();
});
