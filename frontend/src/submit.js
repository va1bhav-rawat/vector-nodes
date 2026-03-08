// submit.js
// Part 4: Sends pipeline to backend and shows a styled result alert.

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const pipelineData = JSON.stringify({ nodes, edges });
      const formData = new FormData();
      formData.append('pipeline', pipelineData);

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      alert('Error contacting backend: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-wrapper">
        <button
          className="submit-btn"
          type="button"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Analyzing…' : '🚀 Submit Pipeline'}
        </button>
      </div>

      {/* Result modal */}
      {result && (
        <div className="result-overlay" onClick={() => setResult(null)}>
          <div className="result-card" onClick={(e) => e.stopPropagation()}>
            <h2>Pipeline Analysis</h2>
            <div className="result-row">
              <span className="result-label">Nodes</span>
              <span className="result-value">{result.num_nodes}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Edges</span>
              <span className="result-value">{result.num_edges}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Is DAG</span>
              <span
                className={`result-badge ${result.is_dag ? 'success' : 'warning'}`}
              >
                {result.is_dag ? '✓ Yes' : '✗ No'}
              </span>
            </div>
            <button className="result-close" onClick={() => setResult(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
