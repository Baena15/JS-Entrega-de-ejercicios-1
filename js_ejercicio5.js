// ─── Exercise 5: Simple Calculator ─────────────────

const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const calcResult = document.getElementById('calcResult');
const calcError = document.getElementById('calcError');
const buttons = document.querySelectorAll('[data-op]');

function calculate(op) {
  calcError.style.display = 'none';

  const a = parseFloat(num1.value);
  const b = parseFloat(num2.value);

  if (isNaN(a) || isNaN(b)) {
    calcError.textContent = 'Por favor, introduce ambos números.';
    calcError.style.display = 'block';
    calcResult.textContent = 'Resultado: —';
    return;
  }

  let result;

  switch (op) {
    case 'add':
      result = a + b;
      break;
    case 'subtract':
      result = a - b;
      break;
    case 'multiply':
      result = a * b;
      break;
    case 'divide':
      if (b === 0) {
        calcError.textContent = 'No se puede dividir entre cero.';
        calcError.style.display = 'block';
        calcResult.textContent = 'Resultado: —';
        return;
      }
      result = a / b;
      break;
    default:
      return;
  }

  // Round to avoid floating point weirdness
  result = Math.round(result * 1e12) / 1e12;
  calcResult.textContent = `Resultado: ${result}`;
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    calculate(btn.dataset.op);
  });
});
