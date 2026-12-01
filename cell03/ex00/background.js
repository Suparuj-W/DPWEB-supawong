const button = document.getElementById("change-color");
let previousColor = "#ffffff";

button.addEventListener("click", function () {
    let color;

    do {
        color = "#" + Math.floor(Math.random() * 16777216)
            .toString(16).padStart(6, "0");
    } while (color === previousColor);

    document.body.style.backgroundColor = color;
    previousColor = color;
});
