
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * RandomNode generates random numeric values.
 * Useful for testing or introducing randomness in the pipeline.
 */
const RandomNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          Random number generator - provides random numeric output.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          No inputs required
        </div>
      </div>
    </BaseNode>
  );
};

export default RandomNode;