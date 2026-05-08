// ─── Exercise 9: Todo List with localStorage ─────────────────

const taskInput = document.getElementById('taskInput');
const btnAddTask = document.getElementById('btnAddTask');
const taskList = document.getElementById('taskList');
const btnClearCompleted = document.getElementById('btnClearCompleted');

const STORAGE_KEY = 'todo_tasks';

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.style.gap = '0.75rem';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.style.width = '20px';
    checkbox.style.height = '20px';
    checkbox.style.cursor = 'pointer';
    checkbox.style.accentColor = '#22d3ee';
    checkbox.addEventListener('change', () => {
      toggleTask(index);
    });

    const span = document.createElement('span');
    span.textContent = task.text;
    span.style.flex = '1';
    span.style.textDecoration = task.completed ? 'line-through' : 'none';
    span.style.color = task.completed ? '#64748b' : '#f1f5f9';

    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'Eliminar';
    btnDelete.className = 'btn btn-danger btn-sm';
    btnDelete.addEventListener('click', () => {
      deleteTask(index);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnDelete);
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = loadTasks();
  tasks.push({ text, completed: false });
  saveTasks(tasks);
  taskInput.value = '';
  taskInput.focus();
  renderTasks();
}

function toggleTask(index) {
  const tasks = loadTasks();
  if (tasks[index]) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks();
  }
}

function deleteTask(index) {
  const tasks = loadTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

function clearCompleted() {
  const tasks = loadTasks().filter(t => !t.completed);
  saveTasks(tasks);
  renderTasks();
}

btnAddTask.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

btnClearCompleted.addEventListener('click', clearCompleted);

// initial render
renderTasks();
