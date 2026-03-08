// textNode.js
// Part 3: Dynamic resize + variable handle extraction

import { useState, useRef, useEffect, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Extract unique variable names
  const variables = useMemo(() => {
    const matches = [];
    let match;
    const re = new RegExp(VARIABLE_REGEX);
    while ((match = re.exec(currText)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    return matches;
  }, [currText]);

  // Auto-resize the textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [currText]);

  // Calculate dynamic width based on longest line
  const dynamicWidth = useMemo(() => {
    const lines = currText.split('\n');
    const maxLen = Math.max(...lines.map((l) => l.length));
    return Math.max(220, Math.min(450, maxLen * 8 + 60));
  }, [currText]);

  const varCount = variables.length;

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      color="#f59e0b"
      outputs={[{ id: 'output' }]}
      style={{ minWidth: dynamicWidth }}
    >
      <div className="node-field">
        <label className="node-label">Text</label>
        <textarea
          ref={textareaRef}
          className="node-textarea"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={1}
        />
      </div>

      {/* Dynamic variable handles on the left */}
      {variables.map((varName, i) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          className="handle handle-input"
          style={{ top: `${((i + 1) / (varCount + 1)) * 100}%` }}
        >
          <span className="variable-handle-label">{varName}</span>
        </Handle>
      ))}
    </BaseNode>
  );
};
