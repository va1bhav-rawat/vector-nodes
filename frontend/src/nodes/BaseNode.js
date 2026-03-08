// BaseNode.js
// Reusable node wrapper — every node uses this for consistent layout & styling.

import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  id,
  title,
  icon,
  color = '#6366f1',
  inputs = [],
  outputs = [],
  children,
  style = {},
  className = '',
}) => {
  const inputCount = inputs.length;
  const outputCount = outputs.length;

  return (
    <div
      className={`base-node ${className}`}
      style={{ '--accent': color, ...style }}
    >
      {/* Header */}
      <div className="base-node-header">
        {icon && <span className="base-node-icon">{icon}</span>}
        <span className="base-node-title">{title}</span>
      </div>

      {/* Body */}
      <div className="base-node-body">{children}</div>

      {/* Input Handles (left side) */}
      {inputs.map((input, i) => (
        <Handle
          key={`input-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          className="handle handle-input"
          style={{ top: `${((i + 1) / (inputCount + 1)) * 100}%` }}
        >
          {input.label && (
            <span className="handle-label handle-label-left">{input.label}</span>
          )}
        </Handle>
      ))}

      {/* Output Handles (right side) */}
      {outputs.map((output, i) => (
        <Handle
          key={`output-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          className="handle handle-output"
          style={{ top: `${((i + 1) / (outputCount + 1)) * 100}%` }}
        >
          {output.label && (
            <span className="handle-label handle-label-right">{output.label}</span>
          )}
        </Handle>
      ))}
    </div>
  );
};
