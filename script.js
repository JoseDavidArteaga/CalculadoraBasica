const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let firstOperand = null;
let operator = null;
let waitForSecondOperand = false;

function updateDisplay() {
    display.textContent = currentInput;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;

        if (button.classList.contains('number')) {
            if (waitForSecondOperand) {
                currentInput = buttonText;
                waitForSecondOperand = false;
            } else {
                currentInput = currentInput === '0' ? buttonText : currentInput + buttonText;
            }
        } else if (button.classList.contains('operator')) {
            switch (buttonText) {
                case 'C':
                    currentInput = '0';
                    firstOperand = null;
                    operator = null;
                    waitForSecondOperand = false;
                    break;
                case '←':
                    currentInput = currentInput.slice(0, -1) || '0';
                    break;
                case '=':
                    if (firstOperand !== null && operator !== null) {
                        const secondOperand = parseFloat(currentInput);
                        let result;
                        switch (operator) {
                            case '+':
                                result = firstOperand + secondOperand;
                                break;
                            case '-':
                                result = firstOperand - secondOperand;
                                break;
                            case '*':
                                result = firstOperand * secondOperand;
                                break;
                            case '/':
                                result = firstOperand / secondOperand;
                                break;
                        }
                        currentInput = result.toString();
                        firstOperand = null;
                        operator = null;
                        waitForSecondOperand = true;
                    }
                    break;
                default:
                    if (firstOperand === null) {
                        firstOperand = parseFloat(currentInput);
                    } else if (operator) {
                        // En caso de que se encadenen operaciones
                        const secondOperand = parseFloat(currentInput);
                        // Lógica de cálculo...
                    }
                    operator = buttonText;
                    waitForSecondOperand = true;
                    break;
            }
        }
        updateDisplay();
    });
});