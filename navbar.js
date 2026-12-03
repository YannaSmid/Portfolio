
document.addEventListener("DOMContentLoaded", () => {
    fetch("./navbar.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load navbar.html");
            }
            return response.text();
        })
        .then(data => {
            document.getElementById("navbar-placeholder").innerHTML = data;

            // Initialize hamburger menu
            const hamburger = document.querySelector(".hamburger");
            const navLinks = document.querySelector(".nav-links");

            hamburger.addEventListener("click", () => {
                navLinks.classList.toggle("active");
            });
        })
        .catch(error => console.error(error));
});
