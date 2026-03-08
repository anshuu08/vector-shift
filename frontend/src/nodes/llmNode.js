import { useState } from 'react';
import { BaseNode, NodeField, NodeSelect } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🧠"
      accentColor="#a78bfa"
      inputs={[
        { id: 'system', label: 'System Prompt', color: '#f59e0b' },
        { id: 'prompt', label: 'Prompt', color: '#a78bfa' },
      ]}
      outputs={[{ id: 'response', label: 'Response', color: '#a78bfa' }]}
    >
      <NodeField label="Model">
        <NodeSelect
          value={model}
          onChange={e => setModel(e.target.value)}
          options={[
            { value: 'gpt-4o', label: 'GPT-4o' },
            { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
            { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
            { value: 'claude-3-opus', label: 'Claude 3 Opus' },
            { value: 'claude-3-sonnet', label: 'Claude 3 Sonnet' },
            { value: 'gemini-pro', label: 'Gemini Pro' },
          ]}
        />
      </NodeField>
      <div style={{
        padding: '8px 10px',
        background: '#0f0f1a',
        borderRadius: '8px',
        border: '1px solid #2d2d4e',
        fontSize: '11px',
        color: '#64748b',
        lineHeight: 1.5,
      }}>
        🔗 Connect a <span style={{ color: '#f59e0b' }}>System</span> prompt and a{' '}
        <span style={{ color: '#a78bfa' }}>User</span> prompt to get a response.
      </div>
    </BaseNode>
  );
};
