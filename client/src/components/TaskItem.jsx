import { useRef, useState } from 'react';

const PRIORITY_LABEL = { low: 'Baixa', medium: 'Média', high: 'Alta' };

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const liRef = useRef(null);
  const [removing, setRemoving] = useState(false);
  const [bounce, setBounce] = useState(false);

  function handleToggle() {
    setBounce(true);
    onToggle(task.id);
  }

  function handleDelete() {
    setRemoving(true);
  }

  function handleAnimationEnd(e) {
    if (bounce && e.animationName === 'checkBounce') setBounce(false);
    if (removing && e.animationName === 'fadeSlideOut') onDelete(task.id);
  }

  let className = 'task-item';
  if (task.done) className += ' done';
  if (removing) className += ' removing';
  if (bounce) className += ' check-bounce';

  return (
    <li ref={liRef} className={className} onAnimationEnd={handleAnimationEnd}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.done}
        onChange={handleToggle}
        data-id={task.id}
      />
      <span
        className="task-text"
        dangerouslySetInnerHTML={{ __html: escapeHtml(task.text) }}
      />
      <span className={`priority-badge ${task.priority}`}>
        {PRIORITY_LABEL[task.priority]}
      </span>
      <div className="task-actions">
        <button className="edit-btn" onClick={() => onEdit(task)}>Editar</button>
        <button className="delete-btn" onClick={handleDelete}>Excluir</button>
      </div>
    </li>
  );
}
