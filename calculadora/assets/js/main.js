import { add, subtract, multiply, divide } from 'labsjavascript-calculator';

document.addEventListener('DOMContentLoaded', () => {
  const inputDisplay = document.getElementById('input');
  const numberButtons = document.querySelectorAll('[data-number]');
  const operatorButtons = document.querySelectorAll('[data-operator]');
  const clearButton = document.getElementById('clear');
  const equalsButton = document.getElementById('equals');

  let currentInput = '';
  let operator = null;
  let firstValue = null;

  // Mostrar números
  numberButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentInput += btn.dataset.number;
      inputDisplay.textContent = currentInput;
    });
  });

  // Operadores
  operatorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (currentInput === '') return;

      firstValue = parseFloat(currentInput);
      operator = btn.dataset.operator;
      currentInput = '';
      inputDisplay.textContent = operator;
    });
  });

  // Limpiar
  clearButton.addEventListener('click', () => {
    currentInput = '';
    operator = null;
    firstValue = null;
    inputDisplay.textContent = '';
  });

  // Calcular
  equalsButton.addEventListener('click', () => {
    if (currentInput === '' || operator === null || firstValue === null) {
      inputDisplay.textContent = 'Error';
      return;
    }

    const secondValue = parseFloat(currentInput);
    let result;

    switch (operator) {
      case '+':
        result = add(firstValue, secondValue);
        break;
      case '-':
        result = subtract(firstValue, secondValue);
        break;
      case '*':
        result = multiply(firstValue, secondValue);
        break;
      case '/':
        if (secondValue === 0) {
          inputDisplay.textContent = 'Error: ÷0';
          return;
        }
        result = divide(firstValue, secondValue);
        break;
      default:
        inputDisplay.textContent = 'Op Inválida';
        return;
    }

    inputDisplay.textContent = result;
    currentInput = result.toString();
    operator = null;
    firstValue = null;
  });
});
