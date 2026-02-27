import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import EditModal from './components/EditModal';

export default function App() {
  const { tasks, addTask, toggleTask, deleteTask, editTask, clearDone } = useTasks();
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);

  const filtered = tasks.filter(t => {
    if (filter === 'pending') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;

  return (
    <div className="container">
      <header>
        <h1 className="logo">Tas<span>work</span></h1>
        <p className="subtitle">Gerencie suas tarefas com facilidade</p>
      </header>

      <TaskInput onAdd={addTask} />

      <Filters current={filter} onChange={setFilter} />

      <TaskList
        tasks={filtered}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={setEditingTask}
      />

      <div className="footer-info">
        <span>{total} tarefa{total !== 1 ? 's' : ''} &bull; {done} concluída{done !== 1 ? 's' : ''}</span>
        <button className="clear-done-btn" onClick={clearDone}>Limpar concluídas</button>
      </div>

      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={editTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}
