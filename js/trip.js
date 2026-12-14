const tripPlaces = {
    beaches: [
        "RK Beach",
        "Rushikonda Beach",
        "Yarada Beach",
        "Bheemili Beach",
        "Thotlakonda Beach"
    ],
    nature: [
        "Kailasagiri",
        "Dolphin's Nose",
        "Kambalakonda Wildlife Sanctuary",
        "Erra Matti Dibbalu",
        "Tenneti Park"
    ],
    heritage: [
        "INS Kursura Submarine Museum",
        "TU 142 Aircraft Museum",
        "Simhachalam Temple",
        "Bavikonda Buddhist Complex",
        "Thotlakonda Buddhist Complex"
    ],
    family: [
        "Indira Gandhi Zoological Park",
        "VUDA Park",
        "Kailasagiri",
        "Visakha Museum",
        "Tenneti Park"
    ],
    food: [
        "RK Beach Food Stalls",
        "Visakhapatnam Seafood Restaurants",
        "Jagadamba Junction Food Spots",
        "Siripuram Restaurants",
        "Beach Road Cafes"
    ]
};

const planTripBtn = document.getElementById("planTripBtn");
const itinerarySection = document.getElementById("itinerarySection");
const itineraryOutput = document.getElementById("itineraryOutput");
const resetTripBtn = document.getElementById("resetTripBtn");
// when click on 
planTripBtn.addEventListener("click", generateTrip);
function generateTrip() {
    const days = Number(document.getElementById("tripDays").value);
    const pace = document.getElementById("tripPace").value;
    const selectedInterests = [
        ...document.querySelectorAll(
            'input[name="interest"]:checked'
        )
    ].map(input => input.value);

    if (selectedInterests.length === 0) {
        alert("Please select at least one interest.");
        return;
    }

    // Combine selected places
    let places = [];
    selectedInterests.forEach(interest => {
        places.push(...tripPlaces[interest]);
    });

    // Remove duplicate places
    places = [...new Set(places)];

    // Places per day based on travel pace
    let placesPerDay;

    if (pace === "relaxed") {
        placesPerDay = 2;
    } else if (pace === "balanced") {
        placesPerDay = 3;
    } else {
        placesPerDay = 4;
    }
    const totalPlaces = days * placesPerDay;
    places.sort(() => Math.random() - 0.5);
    // Build itinerary
    let output = "";
    const timeSlots = [
        "Morning",
        "Afternoon",
        "Evening",
        "Extra stop"
    ];
    for (let day = 0; day < days; day++) {
        output += `
            <div class="day-plan">
                <h4>Day ${day + 1}</h4>
        `;

        for (let stop = 0; stop < placesPerDay; stop++) {

            const index = day * placesPerDay + stop;

            if (index >= places.length || index >= totalPlaces) {
                break;
            }

            const place = places[index];

            const mapUrl =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(place + ", Visakhapatnam");

            output += `
                <div class="day-stop">
                    <strong>${timeSlots[stop]}</strong>
                    <span>${place}</span>
                    <a href="${mapUrl}"
                       target="_blank"
                       rel="noopener noreferrer">
                        View location
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            `;
        }

        output += `</div>`;
    }

    itineraryOutput.innerHTML = output;

    itinerarySection.hidden = false;

    itinerarySection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
resetTripBtn.addEventListener("click", () => {
    itinerarySection.hidden = true;
    itineraryOutput.innerHTML = "";
    document.getElementById("tripDays").value = "1";
    document.getElementById("tripPace").value = "balanced";
    document.querySelectorAll(
        'input[name="interest"]'
    ).forEach(input => {
        input.checked = input.value === "beaches";
    });

});
