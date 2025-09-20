
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useReactFlow } from 'reactflow';
import type { NodeProps } from 'reactflow';
import BaseNode from './BaseNode';
import type { NodeData, NodeHandle } from '../../types';

/**
 * TextNode allows users to create text templates with variable placeholders.
 * Variables in {{variable}} format automatically generate new input handles.
 */
const TextNode: React.FC<NodeProps<NodeData>> = ({ id, data, ...nodeProps }) => {
  const { getNode, setNodes } = useReactFlow();
  const [text, setText] = useState(data.text || '');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, []);

  useEffect(() => {
    adjustTextareaHeight();
  }, [text, adjustTextareaHeight]);

  // Extract variables and update node inputs dynamically
  useEffect(() => {
    const currentNode = getNode(id);
    if (!currentNode) return;

    // Find all {{variable}} patterns in text
    const variablePattern = /{{([^}]+)}}/g;
    const foundVariables = [...text.matchAll(variablePattern)]
      .map(match => match[1].trim())
      .filter(Boolean); // Remove empty variables

    // Create handles for discovered variables
    const dynamicInputs: NodeHandle[] = foundVariables.map(variable => ({
      id: variable,
      label: variable,
      isDynamic: true,
    }));

    // Preserve static inputs, replace dynamic ones
    const staticInputs = currentNode.data.inputs.filter(input => !input.isDynamic);
    const currentDynamicInputs = currentNode.data.inputs.filter(input => input.isDynamic);
    
    // Only update if the dynamic inputs actually changed
    const inputsChanged = 
      dynamicInputs.length !== currentDynamicInputs.length ||
      dynamicInputs.some(newInput => 
        !currentDynamicInputs.some(oldInput => oldInput.id === newInput.id)
      );

    if (inputsChanged) {
      setNodes((nodes) =>
        nodes.map((node) => {
          if (node.id === id) {
            return {
              ...node,
              data: {
                ...node.data,
                text,
                inputs: [...staticInputs, ...dynamicInputs],
              },
            };
          }
          return node;
        })
      );
    }
  }, [text, id, getNode, setNodes]);

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  // Use current node data to ensure we have the latest input handles
  const currentNode = getNode(id);
  const nodeData = currentNode?.data || data;

  return (
    <BaseNode {...nodeProps} id={id} data={nodeData}>
      <div className="space-y-2">
        <label className="block text-xs font-medium text-gray-600">
          Template (use {`{{variable}}`} for inputs)
        </label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleTextChange}
          placeholder="Enter template text with {{variables}}"
          className="nodrag bg-white border border-gray-300 rounded-md p-2 w-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none overflow-hidden min-h-[60px]"
        />
      </div>
    </BaseNode>
  );
};

export default TextNode;