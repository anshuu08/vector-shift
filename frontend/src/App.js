import { PipelineCanvas } from './ui';
import { Toolbar } from './toolbar';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#0a0a14' }}>
      {/* Header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '56px',
        background: 'linear-gradient(90deg, #0f0f1a, #12121f)',
        borderBottom: '1px solid #1e1e3a',
        display: 'flex', alignItems: 'center', padding: '0 24px',
        zIndex: 200, gap: '12px',
        fontFamily: "'DM Sans', sans-serif",
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      }}>
        <span style={{ fontSize: '22px' }}>⚡</span>
        <span style={{
          fontSize: '18px', fontWeight: 800, color: '#e2e8f0',
          letterSpacing: '-0.02em',
        }}>
          Vector<span style={{ color: '#6366f1' }}>Shift</span>
        </span>
        <span style={{
          fontSize: '11px', color: '#475569',
          background: '#1e1e3a', padding: '3px 10px',
          borderRadius: '20px', fontWeight: 600,
          letterSpacing: '0.05em', textTransform: 'uppercase',
        }}>
          Pipeline Builder
        </span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', color: '#334155' }}>Drag • Connect • Submit</span>
        </div>
      </div>

      {/* Main content shifted below header */}
      <div style={{ paddingTop: '56px', height: '100vh', boxSizing: 'border-box' }}>
        <PipelineCanvas />
      </div>

      <Toolbar />
      <SubmitButton />
    </div>
  );
}

export default App;
