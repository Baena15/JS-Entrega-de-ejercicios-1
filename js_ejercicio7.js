// ─── Exercise 7: Random Password Generator ─────────────────

const passLength = document.getElementById('passLength');
const btnGenerate = document.getElementById('btnGenerate');
const passwordResult = document.getElementById('passwordResult');
const passError = document.getElementById('passError');

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';

function generatePassword(length) {
  let password = '';
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  for (let i = 0; i < length; i++) {
    password += chars[array[i] % chars.length];
  }
  return password;
}

btnGenerate.addEventListener('click', () => {
  passError.style.display = 'none';

  const length = parseInt(passLength.value, 10);

  if (isNaN(length) || passLength.value.trim() === '') {
    passError.textContent = 'Introduce una longitud válida.';
    passError.style.display = 'block';
    passwordResult.textContent = '—';
    return;
  }

  if (length < 4) {
    passError.textContent = 'La longitud debe ser mayor o igual a 4.';
    passError.style.display = 'block';
    passwordResult.textContent = '—';
    return;
  }

  const password = generatePassword(length);
  passwordResult.textContent = password;
});
