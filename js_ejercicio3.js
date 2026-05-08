// ─── Exercise 3: Dynamic List ─────────────────

const itemInput = document.getElementById('itemInput');
const btnAdd = document.getElementById('btnAdd');
const itemList = document.getElementById('itemList');

function createListItem(text) {
  const li = document.createElement('li');
  li.textContent = text;

  const btnDelete = document.createElement('button');
  btnDelete.textContent = 'Eliminar';
  btnDelete.className = 'btn btn-danger btn-sm';
  btnDelete.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(btnDelete);
  return li;
}

function addItem() {
  const text = itemInput.value.trim();
  if (!text) return;

  const li = createListItem(text);
  itemList.appendChild(li);
  itemInput.value = '';
  itemInput.focus();
}

btnAdd.addEventListener('click', addItem);

itemInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addItem();
});
