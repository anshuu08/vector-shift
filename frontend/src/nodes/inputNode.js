import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="⤵️"
      accentColor="#22d3ee"
      outputs={[{ id: 'value', label: 'Value', color: '#22d3ee' }]}
    >
      <NodeField label="Name">
        <NodeInput value={name} onChange={e => setName(e.target.value)} placeholder="input_name" />
      </NodeField>
      <NodeField label="Type">
        <NodeSelect
          value={inputType}
          onChange={e => setInputType(e.target.value)}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' },
            { value: 'Number', label: 'Number' },
            { value: 'Image', label: 'Image' },
          ]}
        />
      </NodeField>
    </BaseNode>
  );
};
