
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * DateNode provides the current date/time as output.
 * Useful for timestamping or date-based operations in the pipeline.
 */
const DateNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          Current date provider - outputs timestamp data.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          No inputs required
        </div>
      </div>
    </BaseNode>
  );
};

export default DateNode;