// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <span className="pipeline-toolbar-title">⚡ VectorNodes</span>
      <div className="pipeline-toolbar-divider" />
      <div className="toolbar-nodes">
        <DraggableNode type="customInput" label="Input" icon="📥" />
        <DraggableNode type="llm" label="LLM" icon="🤖" />
        <DraggableNode type="customOutput" label="Output" icon="📤" />
        <DraggableNode type="text" label="Text" icon="📝" />
        <DraggableNode type="note" label="Note" icon="📌" />
        <DraggableNode type="math" label="Math" icon="🧮" />
        <DraggableNode type="filter" label="Filter" icon="🔍" />
        <DraggableNode type="merge" label="Merge" icon="🔀" />
        <DraggableNode type="timer" label="Timer" icon="⏱️" />
      </div>
    </div>
  );
};
