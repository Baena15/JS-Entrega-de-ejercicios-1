// ─── Exercise 1: Background Color Changer ─────────────────

const btnColor = document.getElementById('btnColor');
const colorDisplay = document.getElementById('colorDisplay');

function getRandomColor() {
  const hex = Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0');
  return '#' + hex;
}

btnColor.addEventListener('click', () => {
  const newColor = getRandomColor();
  document.body.style.background = newColor;
  colorDisplay.textContent = newColor;
});
