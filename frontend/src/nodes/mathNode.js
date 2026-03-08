// mathNode.js
// Takes two numeric inputs, outputs a result based on a selected operation.

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');

  const opLabels = {
    add: 'A + B',
    subtract: 'A − B',
    multiply: 'A × B',
    divide: 'A ÷ B',
  };

  return (
    <BaseNode
      id={id}
      title="Math"
      icon="🧮"
      color="#22c55e"
      inputs={[
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ]}
      outputs={[{ id: 'result' }]}
    >
      <div className="node-field">
        <label className="node-label">Operation</label>
        <select
          className="node-select"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (−)</option>
          <option value="multiply">Multiply (×)</option>
          <option value="divide">Divide (÷)</option>
        </select>
      </div>
      <p className="node-info" style={{ textAlign: 'center', fontWeight: 600 }}>
        {opLabels[operation]}
      </p>
    </BaseNode>
  );
};
