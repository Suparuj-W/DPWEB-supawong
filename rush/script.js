const button = document.getElementById("hours-button");
const hours = document.getElementById("hours");

button.addEventListener("click", function () {
    if (hours.hidden) {
        hours.hidden = false;
        button.textContent = "Hide Opening Hours";
    } else {
        hours.hidden = true;
        button.textContent = "Show Opening Hours";
    }
});
