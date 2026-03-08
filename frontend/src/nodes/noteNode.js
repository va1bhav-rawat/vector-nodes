// noteNode.js
// A sticky-note comment node with no handles.

import { useState, useRef, useEffect } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note…');
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [text]);

  return (
    <BaseNode id={id} title="Note" icon="📌" color="#facc15">
      <textarea
        ref={ref}
        className="node-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
      />
    </BaseNode>
  );
};
