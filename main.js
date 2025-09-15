const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let lastInputIsOperator = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const num = button.getAttribute('data-num');
    const op = button.getAttribute('data-op');

    if (button.id === 'clear') {
      currentInput = '';
      display.value = '';
      lastInputIsOperator = false;
    } 
    else if (button.id === 'equals') {
      if (currentInput) {
        try {
          let result = eval(currentInput);
          display.value = result;
          currentInput = result.toString();
          lastInputIsOperator = false;
        } catch {
          display.value = "Error";
          currentInput = '';
        }
      }
    } 
    else if (num !== null) {
      if (num === '.' && currentInput.includes('.')) {
        return;
      }
      currentInput += num;
      display.value = currentInput;
      lastInputIsOperator = false;
    } 
    else if (op !== null) {
      if (currentInput === '') return;
      if (lastInputIsOperator) {
        currentInput = currentInput.slice(0, -1) + op;
      } else {
        currentInput += op;
        lastInputIsOperator = true;
      }
      display.value = currentInput;
    }
  });
});
