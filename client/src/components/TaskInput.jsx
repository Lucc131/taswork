import { useState, useRef } from 'react';

function addRipple(e, btn) {
  const circle = document.createElement('span');
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const rect = btn.getBoundingClientRect();
  circle.style.cssText = `
    position:absolute;width:${diameter}px;height:${diameter}px;
    left:${e.clientX - rect.left - diameter / 2}px;
    top:${e.clientY - rect.top - diameter / 2}px;
    background:rgba(255,255,255,0.25);border-radius:50%;
    pointer-events:none;animation:ripple 0.5s linear forwards;
  `;
  btn.appendChild(circle);
  circle.addEventListener('animationend', () => circle.remove());
}

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [shake, setShake] = useState(false);
  const btnRef = useRef(null);

  function handleAdd(e) {
    if (btnRef.current) addRipple(e, btnRef.current);
    if (!text.trim()) {
      setShake(true);
      return;
    }
    onAdd(text.trim(), priority);
    setText('');
    setPriority('medium');
  }

  return (
    <div className="input-area">
      <input
        type="text"
        placeholder="Nova tarefa..."
        maxLength={120}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd(e)}
        className={shake ? 'shake' : ''}
        onAnimationEnd={() => setShake(false)}
      />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Baixa</option>
        <option value="medium">Média</option>
        <option value="high">Alta</option>
      </select>
      <button className="add-btn" ref={btnRef} onClick={handleAdd}>Adicionar</button>
    </div>
  );
}
