const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

let firstNumber = null;
let operator = null;
let waitingForSecond = false;

function updateDisplay(value) {
  display.value = value;
}

function inputNumber(num) {
  if (display.value === '0' || waitingForSecond) {
    updateDisplay(num);
    waitingForSecond = false;
  } else {
    updateDisplay(display.value + num);
  }
}

function inputDecimal() {
  if (waitingForSecond) {
    updateDisplay('0.');
    waitingForSecond = false;
    return;
  }

  if (!display.value.includes('.')) {
    updateDisplay(display.value + '.');
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(display.value);

  if (operator && waitingForSecond) {
    operator = nextOperator;
    return;
  }

  if (firstNumber === null) {
    firstNumber = inputValue;
  } else if (operator) {
    const result = calculate(firstNumber, inputValue, operator);
    updateDisplay(String(result));
    firstNumber = result;
  }

  waitingForSecond = true;
  operator = nextOperator;
}

function calculate(a, b, op) {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? 0 : a / b;
    default:
      return b;
  }
}

function clearAll() {
  firstNumber = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay('0');
}

function backspace() {
  if (waitingForSecond) return;

  if (display.value.length <= 1) {
    updateDisplay('0');
  } else {
    updateDisplay(display.value.slice(0, -1));
  }
}

function handleEquals() {
  if (operator === null || waitingForSecond) return;

  const secondNumber = parseFloat(display.value);
  const result = calculate(firstNumber, secondNumber, operator);

  updateDisplay(String(result));
  firstNumber = null;
  operator = null;
  waitingForSecond = false;
}

buttons.addEventListener('click', (event) => {
  const target = event.target;
  if (!target.matches('button')) return;

  const { value, action } = target.dataset;

  if (action === 'clear') {
    clearAll();
    return;
  }

  if (action === 'backspace') {
    backspace();
    return;
  }

  if (action === 'equals') {
    handleEquals();
    return;
  }

  if (value === '.') {
    inputDecimal();
    return;
  }

  if (['+', '-', '*', '/'].includes(value)) {
    handleOperator(value);
    return;
  }

  inputNumber(value);
});
