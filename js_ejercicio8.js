// ─── Exercise 8: Word & Character Counter ─────────────────

const textInput = document.getElementById('textInput');
const wordCount = document.getElementById('wordCount');
const charCount = document.getElementById('charCount');

function updateCounts() {
  const text = textInput.value;

  // Characters: exclude spaces and line breaks
  const chars = text.replace(/\s/g, '').length;

  // Words: split by whitespace, filter out empty strings
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

  charCount.textContent = chars;
  wordCount.textContent = words;
}

textInput.addEventListener('input', updateCounts);
