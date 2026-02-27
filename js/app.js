const API = 'http://localhost:3000/api/tasks';

const taskInput = document.getElementById('task-input');
const taskPriority = document.getElementById('task-priority');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const clearDoneBtn = document.getElementById('clear-done-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

const modalOverlay = document.getElementById('modal-overlay');
const modalInput = document.getElementById('modal-input');
const modalPriority = document.getElementById('modal-priority');
const modalSave = document.getElementById('modal-save');
const modalCancel = document.getElementById('modal-cancel');

let tasks = [];
let currentFilter = 'all';
let editingId = null;

async function loadTasks() {
  try {
    const res = await fetch(API);
    tasks = await res.json();
    render();
  } catch {
    tasks = [];
    render();
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

async function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    shakeInput();
    return;
  }

  const task = {
    id: generateId(),
    text,
    priority: taskPriority.value,
    done: false,
    createdAt: Date.now()
  };

  taskInput.value = '';
  taskPriority.value = 'medium';

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });

  await loadTasks();
}

function shakeInput() {
  taskInput.style.animation = 'none';
  taskInput.offsetHeight;
  taskInput.style.animation = 'shake 0.35s ease';
  taskInput.addEventListener('animationend', () => taskInput.style.animation = '', { once: true });
}

async function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const li = taskList.querySelector(`[data-id="${id}"]`)?.closest('.task-item');
  if (li) {
    li.classList.add('check-bounce');
    li.addEventListener('animationend', () => li.classList.remove('check-bounce'), { once: true });
  }

  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: !task.done })
  });

  await loadTasks();
}

async function deleteTask(id) {
  const li = taskList.querySelector(`[data-id="${id}"]`)?.closest('.task-item');
  if (li) {
    li.classList.add('removing');
    li.addEventListener('animationend', async () => {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      await loadTasks();
    }, { once: true });
  } else {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    await loadTasks();
  }
}

function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  editingId = id;
  modalInput.value = task.text;
  modalPriority.value = task.priority;
  modalOverlay.classList.remove('hidden');
  modalInput.focus();
}

async function saveEdit() {
  const text = modalInput.value.trim();
  if (!text) return;

  await fetch(`${API}/${editingId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, priority: modalPriority.value })
  });

  closeModal();
  await loadTasks();
}

function closeModal() {
  const modal = modalOverlay.querySelector('.modal');
  modal.classList.add('closing');
  modal.addEventListener('animationend', () => {
    modalOverlay.classList.add('hidden');
    modal.classList.remove('closing');
    editingId = null;
  }, { once: true });
}

async function clearDone() {
  const done = tasks.filter(t => t.done);
  await Promise.all(done.map(t => fetch(`${API}/${t.id}`, { method: 'DELETE' })));
  await loadTasks();
}

function getFilteredTasks() {
  if (currentFilter === 'pending') return tasks.filter(t => !t.done);
  if (currentFilter === 'done') return tasks.filter(t => t.done);
  return tasks;
}

const priorityLabel = { low: 'Baixa', medium: 'Média', high: 'Alta' };

function render() {
  const filtered = getFilteredTasks();
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    taskList.innerHTML = '<p class="empty-state">Nenhuma tarefa aqui.</p>';
  } else {
    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item' + (task.done ? ' done' : '');

      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} data-id="${task.id}" />
        <span class="task-text">${escapeHtml(task.text)}</span>
        <span class="priority-badge ${task.priority}">${priorityLabel[task.priority]}</span>
        <div class="task-actions">
          <button class="edit-btn" data-id="${task.id}">Editar</button>
          <button class="delete-btn" data-id="${task.id}">Excluir</button>
        </div>
      `;

      taskList.appendChild(li);
    });
  }

  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  taskCount.textContent = `${total} tarefa${total !== 1 ? 's' : ''} • ${done} concluída${done !== 1 ? 's' : ''}`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

taskList.addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains('task-checkbox')) toggleTask(id);
  if (e.target.classList.contains('edit-btn')) openEditModal(id);
  if (e.target.classList.contains('delete-btn')) deleteTask(id);
});

taskList.addEventListener('change', e => {
  if (e.target.classList.contains('task-checkbox')) {
    toggleTask(e.target.dataset.id);
  }
});

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener('click', clearDone);
modalSave.addEventListener('click', saveEdit);
modalCancel.addEventListener('click', closeModal);

modalInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') saveEdit();
  if (e.key === 'Escape') closeModal();
});

modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

function addRipple(btn) {
  btn.addEventListener('click', function (e) {
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const rect = btn.getBoundingClientRect();
    circle.style.cssText = `
      position:absolute;
      width:${diameter}px;
      height:${diameter}px;
      left:${e.clientX - rect.left - diameter / 2}px;
      top:${e.clientY - rect.top - diameter / 2}px;
      background:rgba(255,255,255,0.25);
      border-radius:50%;
      pointer-events:none;
      animation: ripple 0.5s linear forwards;
    `;
    btn.appendChild(circle);
    circle.addEventListener('animationend', () => circle.remove());
  });
}

addRipple(addBtn);
document.querySelectorAll('.filter-btn').forEach(addRipple);

loadTasks();
