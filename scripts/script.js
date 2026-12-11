// Nav balk laten zien als je niet meer bovenaan (home) bent
const nav = document.getElementById("stickyNav");

window.addEventListener("scroll", function () {
    nav.classList.toggle("visible", window.scrollY > 100);
});

// Contactformulier: velden uitlezen en controleren (er wordt niets echt verstuurd)
function verstuur() {
    let naam = document.getElementById("naam").value;
    let email = document.getElementById("email").value;
    let bericht = document.getElementById("bericht").value;
    let melding = document.getElementById("melding");

    if (naam === "" || email === "" || bericht === "") {
        melding.classList.remove("goed");
        melding.classList.add("fout");
        melding.innerHTML = "Vul alle velden in.";
    } else {
        melding.classList.remove("fout");
        melding.classList.add("goed");
        melding.innerHTML = "Bedankt " + naam + ", ik neem contact met je op via " + email + ".";

        document.getElementById("naam").value = "";
        document.getElementById("email").value = "";
        document.getElementById("bericht").value = "";
    }
}
