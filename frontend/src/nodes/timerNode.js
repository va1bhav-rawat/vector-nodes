// timerNode.js
// Configurable delay/timer node.

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1);

  return (
    <BaseNode
      id={id}
      title="Timer"
      icon="⏱️"
      color="#a855f7"
      inputs={[{ id: 'trigger', label: 'Trigger' }]}
      outputs={[{ id: 'done' }]}
    >
      <div className="node-field">
        <label className="node-label">Delay (seconds)</label>
        <input
          className="node-input"
          type="number"
          min={0}
          step={0.1}
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
        />
      </div>
      <p className="node-info" style={{ textAlign: 'center' }}>
        ⏳ {delay}s delay
      </p>
    </BaseNode>
  );
};
