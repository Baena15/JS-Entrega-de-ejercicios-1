// ─── Exercise 4: Real-Time Search Filter ─────────────────

const searchInput = document.getElementById('searchInput');
const searchList = document.getElementById('searchList');
const noResults = document.getElementById('noResults');

const items = [
  'Perro', 'Gato', 'Pez', 'Elefante', 'León',
  'Tigre', 'Jirafa', 'Mono', 'Águila', 'Tortuga',
  'Delfín', 'Caballo', 'Oso', 'Lobo', 'Zorro'
];

function renderList(filter = '') {
  searchList.innerHTML = '';
  const term = filter.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const filtered = items.filter(item => {
    const normalized = item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return normalized.includes(term);
  });

  if (filtered.length === 0) {
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    filtered.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      li.style.justifyContent = 'flex-start';
      searchList.appendChild(li);
    });
  }
}

searchInput.addEventListener('input', (e) => {
  renderList(e.target.value);
});

// initial render
renderList();
