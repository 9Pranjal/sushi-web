// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.style.background = "rgba(0,0,0,0.92)";
        navbar.style.backdropFilter = "blur(8px)";
        navbar.style.position = "fixed";
        navbar.style.top = "0";
        navbar.style.left = "0";
        navbar.style.zIndex = "999";
        navbar.style.transition = "0.4s";
    }
    else{
        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "blur(0)";
    }
});


// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const revealElements = document.querySelectorAll(
    ".card, .menu-item, .event-item, .about-container"
);

function revealOnScroll(){

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < triggerBottom){
            el.classList.add("show");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ==========================
// MENU TABS ACTIVE EFFECT
// ==========================

const menuButtons = document.querySelectorAll(".menu-tabs button");

menuButtons.forEach(button => {

    button.addEventListener("click", () => {

        menuButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ==========================
// EVENT TABS ACTIVE EFFECT
// ==========================

const eventButtons = document.querySelectorAll(".event-tabs button");

eventButtons.forEach(button => {

    button.addEventListener("click", () => {

        eventButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ==========================
// BUTTON RIPPLE EFFECT
// ==========================

const buttons = document.querySelectorAll("button, .reserve-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement("span");

        ripple.classList.add("ripple");

        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});


// ==========================
// HERO TEXT ANIMATION
// ==========================

const heroTitle = document.querySelector(".hero-content h1");

window.addEventListener("load", () => {

    heroTitle.style.opacity = "0";
    heroTitle.style.transform = "translateY(50px)";

    setTimeout(() => {

        heroTitle.style.transition = "1s ease";
        heroTitle.style.opacity = "1";
        heroTitle.style.transform = "translateY(0)";

    }, 300);

});


// ==========================
// IMAGE HOVER ZOOM
// ==========================

const images = document.querySelectorAll(".card img, .menu-image img");

images.forEach(img => {

    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.08)";
        img.style.transition = "0.5s";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });

});


// ==========================
// PARALLAX EFFECT
// ==========================

window.addEventListener("scroll", () => {

    const scrolled = window.pageYOffset;

    document.querySelector(".hero").style.backgroundPositionY =
        `${scrolled * 0.5}px`;

});


// ==========================
// LOADING SCREEN
// ==========================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }

});