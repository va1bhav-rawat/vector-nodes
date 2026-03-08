// filterNode.js
// Filters data by a user-specified condition.

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="🔍"
      color="#f43f5e"
      inputs={[{ id: 'data', label: 'Data' }]}
      outputs={[
        { id: 'pass', label: 'Pass' },
        { id: 'fail', label: 'Fail' },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Condition</label>
        <select
          className="node-select"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="greaterThan">Greater Than</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-label">Value</label>
        <input
          className="node-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Filter value…"
        />
      </div>
    </BaseNode>
  );
};
