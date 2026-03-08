import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

// 1. API Call Node
export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Call"
      icon="🌐"
      accentColor="#fb923c"
      inputs={[
        { id: 'body', label: 'Request Body', color: '#fb923c' },
        { id: 'headers', label: 'Headers', color: '#fbbf24' },
      ]}
      outputs={[
        { id: 'response', label: 'Response', color: '#fb923c' },
        { id: 'status', label: 'Status Code', color: '#94a3b8' },
      ]}
    >
      <NodeField label="URL">
        <NodeInput value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
      </NodeField>
      <NodeField label="Method">
        <NodeSelect
          value={method}
          onChange={e => setMethod(e.target.value)}
          options={[
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
            { value: 'PATCH', label: 'PATCH' },
          ]}
        />
      </NodeField>
    </BaseNode>
  );
};

// 2. Condition / If-Else Node
export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'value > 0');

  return (
    <BaseNode
      id={id}
      title="Condition"
      icon="🔀"
      accentColor="#facc15"
      inputs={[{ id: 'value', label: 'Input Value', color: '#facc15' }]}
      outputs={[
        { id: 'true', label: 'True', color: '#22d3ee' },
        { id: 'false', label: 'False', color: '#f87171' },
      ]}
    >
      <NodeField label="Condition">
        <NodeInput
          value={condition}
          onChange={e => setCondition(e.target.value)}
          placeholder="e.g. value > 0"
        />
      </NodeField>
      <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
        <span style={{ fontSize: '11px', color: '#22d3ee', background: '#22d3ee18', padding: '3px 8px', borderRadius: '6px' }}>✓ True →</span>
        <span style={{ fontSize: '11px', color: '#f87171', background: '#f8717118', padding: '3px 8px', borderRadius: '6px' }}>✗ False →</span>
      </div>
    </BaseNode>
  );
};

// 3. Note / Comment Node
export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note here...');
  const [color, setColor] = useState(data?.color || '#fbbf24');

  const colors = ['#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#a78bfa'];

  return (
    <BaseNode
      id={id}
      title="Note"
      icon="📌"
      accentColor={color}
    >
      <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
        {colors.map(c => (
          <div
            key={c}
            onClick={() => setColor(c)}
            style={{
              width: '16px', height: '16px', borderRadius: '50%',
              background: c, cursor: 'pointer',
              border: color === c ? '2px solid white' : '2px solid transparent',
              transition: 'border 0.15s',
            }}
          />
        ))}
      </div>
      <textarea
        value={note}
        onChange={e => setNote(e.target.value)}
        style={{
          width: '100%', minHeight: '70px', background: '#0f0f1a',
          border: `1px solid ${color}44`, borderRadius: '8px',
          padding: '8px 10px', color: '#e2e8f0', fontSize: '12px',
          outline: 'none', boxSizing: 'border-box',
          fontFamily: "'DM Sans', sans-serif", resize: 'vertical',
          lineHeight: 1.5,
        }}
        rows={3}
      />
    </BaseNode>
  );
};

// 4. Data Transform Node
export const TransformNode = ({ id, data }) => {
  const [transform, setTransform] = useState(data?.transform || 'uppercase');

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon="⚙️"
      accentColor="#818cf8"
      inputs={[{ id: 'input', label: 'Input', color: '#818cf8' }]}
      outputs={[{ id: 'output', label: 'Output', color: '#818cf8' }]}
    >
      <NodeField label="Operation">
        <NodeSelect
          value={transform}
          onChange={e => setTransform(e.target.value)}
          options={[
            { value: 'uppercase', label: 'UPPERCASE' },
            { value: 'lowercase', label: 'lowercase' },
            { value: 'trim', label: 'Trim Whitespace' },
            { value: 'reverse', label: 'Reverse String' },
            { value: 'json_parse', label: 'Parse JSON' },
            { value: 'json_stringify', label: 'Stringify JSON' },
            { value: 'base64_encode', label: 'Base64 Encode' },
            { value: 'base64_decode', label: 'Base64 Decode' },
          ]}
        />
      </NodeField>
      <div style={{
        fontSize: '11px', color: '#64748b',
        background: '#0f0f1a', padding: '6px 10px', borderRadius: '6px',
        fontFamily: "'DM Mono', monospace",
      }}>
        fn: <span style={{ color: '#818cf8' }}>{transform}(input)</span>
      </div>
    </BaseNode>
  );
};

// 5. Timer / Delay Node
export const TimerNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || '1000');
  const [unit, setUnit] = useState(data?.unit || 'ms');

  return (
    <BaseNode
      id={id}
      title="Timer"
      icon="⏱️"
      accentColor="#e879f9"
      inputs={[{ id: 'trigger', label: 'Trigger', color: '#e879f9' }]}
      outputs={[{ id: 'output', label: 'After Delay', color: '#e879f9' }]}
    >
      <NodeField label="Delay">
        <div style={{ display: 'flex', gap: '8px' }}>
          <NodeInput
            value={delay}
            onChange={e => setDelay(e.target.value)}
            type="number"
            placeholder="1000"
            style={{ flex: 2 }}
          />
          <NodeSelect
            value={unit}
            onChange={e => setUnit(e.target.value)}
            options={[
              { value: 'ms', label: 'ms' },
              { value: 's', label: 'sec' },
              { value: 'm', label: 'min' },
            ]}
            style={{ flex: 1 }}
          />
        </div>
      </NodeField>
      <div style={{
        fontSize: '11px', color: '#94a3b8', textAlign: 'center',
        background: '#0f0f1a', padding: '5px', borderRadius: '6px',
      }}>
        ⏳ Wait {delay} {unit}
      </div>
    </BaseNode>
  );
};
