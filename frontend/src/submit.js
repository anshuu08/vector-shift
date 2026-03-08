import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore(s => s.nodes);
  const edges = useStore(s => s.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

      const data = await response.json();

      const dagStatus = data.is_dag
        ? '✅ Yes — this is a valid DAG'
        : '❌ No — contains a cycle';

      alert(
        `📊 Pipeline Analysis\n\n` +
        `Nodes:    ${data.num_nodes}\n` +
        `Edges:    ${data.num_edges}\n` +
        `Is DAG:   ${dagStatus}`
      );
    } catch (err) {
      alert(`❌ Failed to connect to backend.\n\nMake sure FastAPI is running on http://localhost:8000\n\nError: ${err.message}`);
    }
  };

  return (
    <div style={{
      position: 'fixed', bottom: '32px', left: '50%',
      transform: 'translateX(-50%)', zIndex: 100,
    }}>
      <button
        onClick={handleSubmit}
        style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          padding: '14px 40px',
          fontSize: '14px',
          fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif",
          cursor: 'pointer',
          letterSpacing: '0.05em',
          boxShadow: '0 4px 24px rgba(99,102,241,0.45), 0 2px 8px rgba(0,0,0,0.3)',
          transition: 'all 0.2s ease',
          textTransform: 'uppercase',
        }}
        onMouseEnter={e => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 8px 32px rgba(99,102,241,0.6), 0 2px 8px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={e => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 4px 24px rgba(99,102,241,0.45), 0 2px 8px rgba(0,0,0,0.3)';
        }}
      >
        ▶ Submit Pipeline
      </button>
    </div>
  );
};
