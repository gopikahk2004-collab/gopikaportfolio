'use strict';

/**
 * Element toggle function
 */
const toggleElem = function (elem) { elem.classList.toggle("active"); }

/**
 * Navbar toggle
 */
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
    navbar.classList.toggle("active");
    document.body.classList.toggle("active");
}

const closeNavbar = function () {
    navbar.classList.remove("active");
    document.body.classList.remove("active");
}

addEventOnElem(navTogglers, "click", toggleNavbar);
addEventOnElem(navLinks, "click", closeNavbar);


/**
 * Header active on scroll
 */
const header = document.querySelector(".header");

const activeHeader = function () {
    if (window.scrollY > 100) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
}

window.addEventListener("scroll", activeHeader);


/**
 * Custom Cursor
 */
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Animate outline with a slight delay for a fluid effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});


/**
 * Helper function just to keep things clean
 */
function addEventOnElem(elem, type, callback) {
    if (elem.length > 1) {
        for (let i = 0; i < elem.length; i++) {
            elem[i].addEventListener(type, callback);
        }
    } else {
        elem.addEventListener(type, callback);
    }
}

/**
 * Simple Typewriter effect
 */
const typeWriterElement = document.querySelector(".type-writer");
const textArray = ["Aspiring Data Analyst", "MSc Student", "Machine Learning Enthusiast"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentText = textArray[textIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typeWriterElement.textContent = currentText.substring(0, charIndex);

    let typeSpeed = isDeleting ? 100 : 200;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start the typewriter effect
document.addEventListener('DOMContentLoaded', typeEffect);
