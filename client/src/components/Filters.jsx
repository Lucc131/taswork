import { useRef } from 'react';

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

const FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'pending', label: 'Pendentes' },
  { key: 'done', label: 'Concluídas' }
];

export default function Filters({ current, onChange }) {
  const refs = useRef({});

  return (
    <div className="filters">
      {FILTERS.map(f => (
        <button
          key={f.key}
          ref={el => refs.current[f.key] = el}
          className={`filter-btn${current === f.key ? ' active' : ''}`}
          onClick={e => { addRipple(e, refs.current[f.key]); onChange(f.key); }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
