
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * APICallNode performs external HTTP requests within the pipeline.
 * Takes URL and payload inputs, returns response and status.
 */
const APICallNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          External API integration - makes HTTP requests with provided data.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          Connect URL and optional payload
        </div>
      </div>
    </BaseNode>
  );
};

export default APICallNode;