
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.textContent = "✕";
    } else {
        menuIcon.textContent = "☰";
    }

});

// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuIcon.textContent = "☰";

    });

});

console.log("Welcome to Gowtham G's Portfolio!");
