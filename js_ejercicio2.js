// ─── Exercise 2: Click Counter ─────────────────

const btnCount = document.getElementById('btnCount');
const clickDisplay = document.getElementById('clickDisplay');

let count = 0;

btnCount.addEventListener('click', () => {
  count++;
  clickDisplay.textContent = `Clics: ${count}`;
});
