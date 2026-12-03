
const searchForm = document.getElementById("searchForm");
const searchResults = document.getElementById("searchResults");

// Fictional sample donor records
const donors = [
    { name: "Sample Donor 1", bloodGroup: "A+", city: "Chennai" },
    { name: "Sample Donor 2", bloodGroup: "O+", city: "Chennai" },
    { name: "Sample Donor 3", bloodGroup: "B+", city: "Coimbatore" },
    { name: "Sample Donor 4", bloodGroup: "AB+", city: "Chennai" },
    { name: "Sample Donor 5", bloodGroup: "O-", city: "Madurai" }
];

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const bloodGroup = document.getElementById("searchBloodGroup").value;
    const city = document.getElementById("searchCity").value.trim();

    const results = donors.filter(function(donor) {
        return donor.bloodGroup === bloodGroup &&
               donor.city.toLowerCase() === city.toLowerCase();
    });

    searchResults.innerHTML = "";

    if (results.length > 0) {
        results.forEach(function(donor) {
            const donorCard = document.createElement("p");
            donorCard.textContent =
                donor.name + " | " + donor.bloodGroup + " | " + donor.city;
            searchResults.appendChild(donorCard);
        });
    } else {
        searchResults.textContent = "No sample donors found.";
    }
});
