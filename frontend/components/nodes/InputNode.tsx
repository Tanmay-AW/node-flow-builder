
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * InputNode represents the entry point for data in the pipeline.
 * Provides a data output that other nodes can consume.
 */
const InputNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <p className="text-sm text-gray-600">
        Pipeline entry point - provides initial data to downstream nodes.
      </p>
    </BaseNode>
  );
};

export default InputNode;