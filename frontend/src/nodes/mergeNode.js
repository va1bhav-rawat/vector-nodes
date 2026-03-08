// mergeNode.js
// Merges two inputs into a single output.

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="🔀"
      color="#06b6d4"
      inputs={[
        { id: 'inputA', label: 'A' },
        { id: 'inputB', label: 'B' },
      ]}
      outputs={[{ id: 'merged' }]}
    >
      <div className="node-field">
        <label className="node-label">Strategy</label>
        <select
          className="node-select"
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
        >
          <option value="concat">Concatenate</option>
          <option value="interleave">Interleave</option>
          <option value="zip">Zip</option>
        </select>
      </div>
    </BaseNode>
  );
};
