// ================================
// SOLAR AGENCY WEBSITE
// script.js
// ================================

// Elements
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll("nav ul li a");



function openImage(src) {
	debugger
	
    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("modalImg").src = src;
}

function closeImage() {
    document.getElementById("imageModal").style.display = "none";
}

// Close with ESC key
document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
        closeImage();
    }
});

// ================================
// Open Mobile Menu
// ================================

menuBtn.addEventListener("click", () => {
    navbar.classList.add("active");
});

// ================================
// Close Mobile Menu
// ================================

closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
});

// ================================
// Close Menu After Clicking Link
// ================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

// ================================
// Close Menu When Clicking Outside
// ================================

document.addEventListener("click", (e) => {

    if (
        navbar.classList.contains("active") &&
        !navbar.contains(e.target) &&
        !menuBtn.contains(e.target)
    ) {

        navbar.classList.remove("active");

    }

});

// ================================
// Active Menu While Scrolling
// ================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ================================
// Header Shadow While Scrolling
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 18px rgba(0,0,0,.20)";

    } else {

        header.style.boxShadow = "0 3px 12px rgba(0,0,0,.12)";

    }

});

// ================================
// Smooth Fade Animation
// ================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".card, .why-box, .about-home, .cta").forEach((el) => {

    observer.observe(el);

});

// ================================
// Back to Top Button (Optional)
// ================================

// Uncomment this section if you create
// a button with id="topBtn"

/*

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", ()=>{

    if(window.scrollY>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

*/

// ================================
// End of File
// ================================