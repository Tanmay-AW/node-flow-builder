
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * MathNode performs mathematical operations on two input values.
 * Useful for calculations within the pipeline flow.
 */
const MathNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          Mathematical operation node - processes numeric inputs.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          Connect values A and B for calculation
        </div>
      </div>
    </BaseNode>
  );
};

export default MathNode;