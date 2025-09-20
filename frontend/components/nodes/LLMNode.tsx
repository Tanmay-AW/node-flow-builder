
import React from 'react';
import BaseNode from './BaseNode';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

/**
 * LLMNode processes input through a Large Language Model.
 * Accepts prompt and context inputs, outputs the model response.
 */
const LLMNode: React.FC<NodeProps<NodeData>> = (props) => {
  return (
    <BaseNode {...props}>
      <div className="space-y-1">
        <p className="text-sm text-gray-600">
          LLM processing node - combines prompt and context to generate responses.
        </p>
        <div className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1">
          Connect prompt template and optional context data
        </div>
      </div>
    </BaseNode>
  );
};

export default LLMNode;