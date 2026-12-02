$(function () {
    let previousColor = 0xFFFFFF;

    $("button, input[type='button'], input[type='submit']")
        .first()
        .on("click", function (event) {
            event.preventDefault();

            let color;

            do {
                color = Math.floor(Math.random() * 0x1000000);
            } while (color === previousColor);

            previousColor = color;

            const hex = "#" + color.toString(16).padStart(6, "0");

            $("body").css("background-color", hex);
        });
});
