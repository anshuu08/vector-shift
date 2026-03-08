const NODE_TYPES = [
  { type: 'customInput', label: 'Input', icon: '⤵️', color: '#22d3ee' },
  { type: 'customOutput', label: 'Output', icon: '⤴️', color: '#f472b6' },
  { type: 'llm', label: 'LLM', icon: '🧠', color: '#a78bfa' },
  { type: 'text', label: 'Text', icon: '📝', color: '#34d399' },
  { type: 'api', label: 'API Call', icon: '🌐', color: '#fb923c' },
  { type: 'condition', label: 'Condition', icon: '🔀', color: '#facc15' },
  { type: 'note', label: 'Note', icon: '📌', color: '#60a5fa' },
  { type: 'transform', label: 'Transform', icon: '⚙️', color: '#818cf8' },
  { type: 'timer', label: 'Timer', icon: '⏱️', color: '#e879f9' },
];

const DraggableItem = ({ type, label, icon, color }) => {
  const onDragStart = (e) => {
    e.dataTransfer.setData('application/reactflow', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 14px',
        background: `${color}11`,
        border: `1px solid ${color}33`,
        borderRadius: '10px',
        cursor: 'grab',
        transition: 'all 0.15s',
        userSelect: 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = `${color}22`;
        e.currentTarget.style.borderColor = `${color}66`;
        e.currentTarget.style.transform = 'translateX(3px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = `${color}11`;
        e.currentTarget.style.borderColor = `${color}33`;
        e.currentTarget.style.transform = 'translateX(0)';
      }}
    >
      <span style={{ fontSize: '18px' }}>{icon}</span>
      <div>
        <div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 600 }}>{label}</div>
        <div style={{ color: '#64748b', fontSize: '10px' }}>{type}</div>
      </div>
      <div style={{
        marginLeft: 'auto',
        width: '6px', height: '6px',
        borderRadius: '50%',
        background: color,
        boxShadow: `0 0 6px ${color}`,
      }} />
    </div>
  );
};

export const Toolbar = () => {
  return (
    <div
      style={{
        position: 'fixed',
        left: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '210px',
        background: 'linear-gradient(145deg, #1a1a2e, #12121f)',
        border: '1px solid #2d2d4e',
        borderRadius: '18px',
        padding: '16px',
        zIndex: 100,
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
        fontFamily: "'DM Sans', sans-serif",
        maxHeight: '85vh',
        overflowY: 'auto',
      }}
    >
      <div style={{
        fontSize: '11px',
        fontWeight: 700,
        color: '#475569',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '12px',
        paddingBottom: '8px',
        borderBottom: '1px solid #2d2d4e',
      }}>
        🧩 Node Palette
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {NODE_TYPES.map(n => (
          <DraggableItem key={n.type} {...n} />
        ))}
      </div>
      <div style={{
        marginTop: '12px',
        paddingTop: '8px',
        borderTop: '1px solid #2d2d4e',
        fontSize: '10px',
        color: '#334155',
        textAlign: 'center',
      }}>
        Drag nodes onto the canvas
      </div>
    </div>
  );
};
