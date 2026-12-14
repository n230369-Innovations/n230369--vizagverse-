const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navcontainer = document.getElementById("navcontainer");
const navLinks = document.querySelectorAll("#navbar a");
const sections = document.querySelectorAll("main section");
const themeIcon = themeBtn.querySelector("i");
const menuIcon = menuBtn.querySelector("i");

// theme
function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("vizag-theme", theme);
    themeIcon.className = theme === "dark"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
    themeBtn.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
    );
    document.querySelector('meta[name="theme-color"]')
        .setAttribute(
            "content",
            theme === "dark" ? "#292019" : "#38271F"
        );
}

const savedTheme = localStorage.getItem("vizag-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");


// Toggle theme.

themeBtn.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark");

});

function openMenu() {
    navcontainer.classList.add("show");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close navigation");
    menuIcon.className = "fa-solid fa-xmark";
}
function closeMenu() {
    navcontainer.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation");
    menuIcon.className = "fa-solid fa-bars";
}
menuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navcontainer.classList.contains("show");
    isOpen ? closeMenu() : openMenu();
});
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });

});
// if outsideclick, close menu
document.addEventListener("click", (event) => {
    const insideMenu = navcontainer.contains(event.target);
    const clickedButton = menuBtn.contains(event.target);
    if (!insideMenu && !clickedButton) {
        closeMenu();
    }
});
window.addEventListener("resize", () => {
    if (window.innerWidth > 1150) {
        closeMenu();
    }

});

// active nav element
function updateActiveLink() {
    let currentSection = "home";
    const activationPoint = window.scrollY + document.getElementById("header").offsetHeight + 100;
    sections.forEach(section => {
        if (activationPoint >= section.offsetTop) {
            currentSection = section.id;
        }
    });
    navLinks.forEach(link => {
        const target = link.getAttribute("href");
        link.classList.toggle(
            "active",
            target === `#${currentSection}`
        );
    });

}
window.addEventListener("scroll", updateActiveLink, {
    passive: true
});
window.addEventListener("hashchange", () => {
    requestAnimationFrame(updateActiveLink);
});
updateActiveLink();

// scroll btn
const topBtn = document.getElementById("topBtn");
// Show button when scrolling
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } 
    else {
        topBtn.style.display = "none";
    }
});
// Scroll to top when clicked
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});