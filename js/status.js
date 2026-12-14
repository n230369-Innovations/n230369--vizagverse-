const statusData = [
    {
        title: "Steel Plant",
        description: "Visakhapatnam Steel Plant is a major integrated steel manufacturing facility and an important part of the city's industrial identity.",
        image: "assets/steelplant.jpeg"
    },
    {
        title: "Major Ports",
        description: "Visakhapatnam Port and Gangavaram Port connect the region to national and international maritime trade.",
        image: "assets/port.jpeg"
    },
    {
        title: "Aviation",
        description: "Visakhapatnam Airport serves as an important air connection for the city and surrounding regions.",
        image: "assets/airport.jpeg"
    },
    {
        title: "Major Companies",
        description: "RINL, HPCL, Hindustan Shipyard and Coromandel are among the major enterprises associated with Vizag.",
        image: "assets/compiness.webp"
    },
    {
        title: "Shipbuilding",
        description: "Hindustan Shipyard Limited contributes to shipbuilding, ship repair and maritime industries.",
        image: "assets/shipyard.jpeg"
    },
    {
        title: "Pharma Industry",
        description: "Jawaharlal Nehru Pharma City is an important pharmaceutical manufacturing hub near Visakhapatnam.",
        image: "assets/pharma.jpeg"
    }
];

const statusFlex = document.getElementById("statusFlex");
statusFlex.innerHTML = statusData.map(item => `
    <article class="status-card">
        <div class="status-image">
            <img src="${item.image}"
                 alt="${item.title}"
                 loading="lazy">
        </div>
        <div class="status-info">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>
    </article>
`).join("");

// MOBILE TAP TO EXPAND
document.querySelectorAll(".status-card").forEach(card => {
    card.addEventListener("click", () => {
        const isActive = card.classList.contains("active");
        document.querySelectorAll(".status-card").forEach(item => {
            item.classList.remove("active");
        });
        if (!isActive) {
            card.classList.add("active");
        }
    });
});
