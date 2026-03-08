import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="⤴️"
      accentColor="#f472b6"
      inputs={[{ id: 'value', label: 'Value', color: '#f472b6' }]}
    >
      <NodeField label="Name">
        <NodeInput value={name} onChange={e => setName(e.target.value)} placeholder="output_name" />
      </NodeField>
      <NodeField label="Type">
        <NodeSelect
          value={outputType}
          onChange={e => setOutputType(e.target.value)}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' },
            { value: 'Image', label: 'Image' },
          ]}
        />
      </NodeField>
    </BaseNode>
  );
};
