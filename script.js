// script.js

console.log("WeatherNow працює!");

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        alert("Прогноз погоди відкрито ☁");

    });

});
