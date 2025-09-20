
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * OutputNode represents the final destination for processed data.
 * Typically the last node in a pipeline flow.
 */
const OutputNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <p className="text-sm text-gray-600">
        Final output - collects processed results from the pipeline.
      </p>
    </BaseNode>
  );
};

export default OutputNode;