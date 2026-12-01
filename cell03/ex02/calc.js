const calculator = document.getElementById('calculator');

calculator.addEventListener('submit', function (event) {
    event.preventDefault();

    const left = document.getElementById('left').value;
    const right = document.getElementById('right').value;
    const operator = document.getElementById('operator').value;

    const a = Number(left);
    const b = Number(right);

    if (!/^[0-9]+$/.test(left) ||
        !/^[0-9]+$/.test(right) ||
        !Number.isInteger(a) ||
        !Number.isInteger(b)) {
        alert('Error :(');
        return;
    }

    if ((operator === '/' || operator === '%') && b === 0) {
        alert("It's over 9000!");
        console.log("It's over 9000!");
        return;
    }

    let result;

    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            result = a / b;
            break;
        case '%':
            result = a % b;
            break;
    }

    alert(result);
    console.log(result);
});

setInterval(function () {
    alert('Please, use me...');
}, 30000);
