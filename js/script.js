function naytaTervehdys() {
    alert("Tervetuloa portfoliooni!");
}


function muutaOtsikko() {
    document.querySelector("h1").style.color = "blue";
    document.querySelector("h1").textContent = "Tervetuloa portfoliooni!";
}

let klikkaukset = 0;
function laskeKlikkaukset() {
    klikkaukset++;
    document.getElementById("laskuri").textContent = "Klikkauksia: " + klikkaukset;
}
