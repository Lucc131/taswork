import { useState, useEffect, useRef } from 'react';

export default function EditModal({ task, onSave, onClose }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [closing, setClosing] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (task) {
      setText(task.text);
      setPriority(task.priority);
    }
  }, [task]);

  function handleClose() {
    setClosing(true);
  }

  function handleAnimationEnd() {
    if (closing) onClose();
  }

  function handleSave() {
    if (!text.trim()) return;
    onSave(task.id, text.trim(), priority);
    handleClose();
  }

  if (!task) return null;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && handleClose()}>
      <div
        ref={modalRef}
        className={`modal${closing ? ' closing' : ''}`}
        onAnimationEnd={handleAnimationEnd}
      >
        <h2>Editar tarefa</h2>
        <input
          type="text"
          maxLength={120}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') handleClose(); }}
          autoFocus
        />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
        </select>
        <div className="modal-actions">
          <button className="modal-save" onClick={handleSave}>Salvar</button>
          <button className="modal-cancel" onClick={handleClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}
