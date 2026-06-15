// Mobile Menu

const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Dark Mode

const themeToggle =
document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeToggle.textContent = "☀️";
    }else{
        localStorage.setItem("theme","light");
        themeToggle.textContent = "🌙";
    }

});

// Load Theme

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

// Scroll Reveal Animation

const reveals =
document.querySelectorAll(".reveal");

function revealElements(){

    reveals.forEach((element) => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            element.classList.add("active");
        }

    });

}

window.addEventListener(
    "scroll",
    revealElements
);

revealElements();

// Close Mobile Menu After Click

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});