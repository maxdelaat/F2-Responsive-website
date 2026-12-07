// Nav balk laten zien als je niet meer bovenaan (home) bent
const nav = document.getElementById("stickyNav");

window.addEventListener("scroll", function () {
    nav.classList.toggle("visible", window.scrollY > 100);
});
