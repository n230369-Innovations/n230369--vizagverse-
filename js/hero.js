const heroData = [
    {
        image: "assets/beach.webp",
        tag: "01 / COASTAL BEAUTY",
        title: "Where the Waves<br><span>Meet Wonder.</span>",
        desc: "Discover the golden shores and beautiful beaches of Visakhapatnam."
    },
    {
         image: "assets/araku.webp",
    tag: "02 / EASTERN GHATS",
    title: "Beyond the Hills,<br><span>Nature Calls.</span>",
    desc: "From Araku's misty valleys to the green landscapes of the Eastern Ghats, discover the natural beauty surrounding Vizag."
    },
    {
        image: "assets/lighthouse.webp",
        tag: "03 / COASTAL HERITAGE",
        title: "Guided by Light,<br><span>Lost in Beauty.</span>",
        desc: "Experience the charm of Vizag's coastal landmarks and endless horizons."
    }
];

const heroSlide = document.getElementById("heroSlide");
const heroTag = document.getElementById("heroTag");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const heroDots = document.getElementById("heroDots");
const slideCurrent = document.getElementById("slideCurrent");

let currentSlide = 0;

// CREATE DOTS
heroData.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "hero-dot";
    dot.addEventListener("click", () => {
        currentSlide = index;
        showSlide();
        restartTimer();
    });
    heroDots.appendChild(dot);
});

function showSlide() {
    const slide = heroData[currentSlide];
    const dots = document.querySelectorAll(".hero-dot");

    heroSlide.classList.add("changing");

    setTimeout(() => {
        heroSlide.style.backgroundImage = `url("${slide.image}")`;

        heroTag.textContent = slide.tag;
        heroTitle.innerHTML = slide.title;
        heroDesc.textContent = slide.desc;

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentSlide);
        });

        slideCurrent.textContent =
            String(currentSlide + 1).padStart(2, "0");

        heroSlide.classList.remove("changing");

    }, 400);
}

// NEXT SLIDE
function nextSlide() {
    currentSlide = (currentSlide + 1) % heroData.length;
    showSlide();
}

// AUTO PLAY
let heroTimer = setInterval(nextSlide, 5000);

// RESET TIMER ON DOT CLICK
function restartTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(nextSlide, 5000);
}

function initializeHero() {
    const slide = heroData[0];

    heroSlide.style.backgroundImage = `url("${slide.image}")`;
    heroTag.textContent = slide.tag;
    heroTitle.innerHTML = slide.title;
    heroDesc.textContent = slide.desc;

    heroDots.children[0].classList.add("active");
    slideCurrent.textContent = "01";
}

initializeHero();