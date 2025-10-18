function clearDisplay() {
    document.getElementById('display').value = '';
}

function backspace() {
    let display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}

function appendToDisplay(value) {
    const display = document.getElementById('display');
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];

    if (operators.includes(lastChar) && operators.includes(value)) return;

    display.value += value;
}

function calculate() {
    let expression = document.getElementById('display').value;

    // Replace square root, square, and power syntax properly
    expression = expression
        .replace(/sqrt\(/g, 'Math.sqrt(')   // √9 → Math.sqrt(9)
        .replace(/\^2/g, '**2')            // x² → **2
        .replace(/\^/g, '**');             // 2^3 → 2**3

    try {
        let result = eval(expression);
        if (result === undefined || result === Infinity || isNaN(result)) {
            throw new Error('Invalid operation');
        }
        document.getElementById('display').value = result;
    } catch (e) {
        document.getElementById('display').value = 'Error';
    }
}

