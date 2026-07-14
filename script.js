// ===========================
// Typing Effect
// ===========================

const text = "Front-End Web Developer";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

window.onload = function () {
    typeWriter();

    // Hero section ko page load par show karo
    const hero = document.querySelector(".hero");
    if (hero) {
        hero.classList.add("show");
    }
};

// ===========================
// Hire Me Button
// ===========================

function hireMe() {
    alert("Thank you for your interest! Please contact me.");
}

// ===========================
// Dark Mode
// ===========================

function darkMode() {
    document.body.classList.toggle("dark");
}

// ===========================
// Scroll Animation
// ===========================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

hiddenElements.forEach((el) => {
    observer.observe(el);
});// Contact Form Validation

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields.");
        return;
    }

    alert("Message Sent Successfully!");

    document.getElementById("contactForm").reset();

});