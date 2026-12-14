const cultureData = [
    {
        title: "Simhachalam Temple",
        image: "assets/simhachalam.jpeg"
    },
    {
        title: "Sri Kanaka Mahalakshmi Temple",
        image: "assets/mahalaxmi.jpeg"
    },
    {
        title: "Thotlakonda Buddhist Monastery",
        image: "assets/historical.jpeg"
    },
    {
        title: "Etikoppaka Toys",
        image: "assets/etikoppaka.jpg"
    },
     {
        title: "Cow Dung Bonfire",
        image: "assets/rangoli.jpg"
    },
     {
        title: "Coastal area Fishing Life",
        image: "assets/lifestylee.jpeg"
    },
    {
        title: "Dhimsa Tribal Dance",
        image: "assets/dhimsa.jpeg"
    }
];

const cultureGrid = document.getElementById("cultureGrid");

cultureGrid.innerHTML = cultureData.map(item => `
    <article class="culture-card" tabindex="0">
        <img
            src="${item.image}"
            alt="${item.title}"
            loading="lazy"
        >
        <div class="culture-overlay">
            <h3>${item.title}</h3>
        </div>
    </article>
`).join("");

const cultureCards = document.querySelectorAll(".culture-card");
cultureCards.forEach(card => {
    card.addEventListener("click", () => {
        // Desktop uses hover; touch devices use tap.
        if (window.matchMedia("(hover: none)").matches) {
            const wasActive = card.classList.contains("active");
            cultureCards.forEach(item => {
                item.classList.remove("active");
            });
            if (!wasActive) {
                card.classList.add("active");
            }
        }
    });

});
