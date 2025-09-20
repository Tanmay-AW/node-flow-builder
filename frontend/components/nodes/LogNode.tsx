
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * LogNode captures and logs values for debugging or monitoring.
 * Acts as a sink for data without producing outputs.
 */
const LogNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          Debug logger - captures values for monitoring and debugging.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          Terminal node - no outputs
        </div>
      </div>
    </BaseNode>
  );
};

export default LogNode;