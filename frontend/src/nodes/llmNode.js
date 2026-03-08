// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🤖"
      color="#0ea5e9"
      inputs={[
        { id: 'system', label: 'System' },
        { id: 'prompt', label: 'Prompt' },
      ]}
      outputs={[{ id: 'response' }]}
    >
      <p className="node-info">
        This is a LLM. Connect a system prompt and user prompt to generate a response.
      </p>
    </BaseNode>
  );
};
