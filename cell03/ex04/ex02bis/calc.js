$(function () {
    const inputs = $("input").not(
        "[type='submit'], [type='button'], [type='reset'], [type='hidden']"
    );

    const leftInput = inputs.eq(0);
    const rightInput = inputs.eq(1);
    const operator = $("select").first();

    function calculate(event) {
        event.preventDefault();

        const leftText = leftInput.val().trim();
        const rightText = rightInput.val().trim();

        if (!/^\d+$/.test(leftText) ||
            !/^\d+$/.test(rightText)) {
            alert("Error :(");
            return;
        }

        const left = Number(leftText);
        const right = Number(rightText);
        const operation = operator.val();

        if (!Number.isSafeInteger(left) ||
            !Number.isSafeInteger(right)) {
            alert("Error :(");
            return;
        }

        if ((operation === "/" || operation === "%") &&
            right === 0) {
            const message = "It's over 9000!";

            console.log(message);
            alert(message);
            return;
        }

        let result;

        switch (operation) {
            case "+":
                result = left + right;
                break;

            case "-":
                result = left - right;
                break;

            case "*":
                result = left * right;
                break;

            case "/":
                result = left / right;
                break;

            case "%":
                result = left % right;
                break;
        }

        console.log(result);
        alert(result);
    }

    $("form").on("submit", calculate);

    $("button, input[type='submit'], input[type='button']")
        .first()
        .on("click", calculate);

    setInterval(function () {
        alert("Please, use me...");
    }, 30000);
});
