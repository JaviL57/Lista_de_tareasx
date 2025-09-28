const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});

function addTask(text, completed = false) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (completed) li.classList.add('completed');

  const left = document.createElement('div');
  left.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.checked = completed;

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  left.appendChild(checkbox);
  left.appendChild(span);

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'delete-btn';
  del.textContent = '🗑';

  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
  });

  del.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(left);
  li.appendChild(del);
  list.appendChild(li);
}


