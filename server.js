const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./server/database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client', 'dist')));

app.get('/api/tasks', (req, res) => {
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY created_at ASC').all();
  res.json(tasks.map(t => ({ ...t, done: t.done === 1 })));
});

app.post('/api/tasks', (req, res) => {
  const { id, text, priority, done, createdAt } = req.body;
  if (!id || !text) return res.status(400).json({ error: 'id e text são obrigatórios' });

  db.prepare(`
    INSERT INTO tasks (id, text, priority, done, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, text, priority || 'medium', done ? 1 : 0, createdAt || Date.now());

  res.status(201).json({ id, text, priority: priority || 'medium', done: !!done, createdAt });
});

app.put('/api/tasks/:id', (req, res) => {
  const { text, priority, done } = req.body;
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' });

  db.prepare(`
    UPDATE tasks SET text = ?, priority = ?, done = ? WHERE id = ?
  `).run(
    text ?? task.text,
    priority ?? task.priority,
    done !== undefined ? (done ? 1 : 0) : task.done,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  res.json({ ...updated, done: updated.done === 1 });
});

app.delete('/api/tasks/:id', (req, res) => {
  const task = db.prepare('SELECT id FROM tasks WHERE id = ?').get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarefa não encontrada' });

  db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Taswork rodando em http://localhost:${PORT}`);
});
