import React from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { NodeData } from '../../types';

interface BaseNodeProps extends NodeProps<NodeData> {
  children?: React.ReactNode;
}

/**
 * BaseNode provides a consistent foundation for all pipeline nodes.
 * Handles common styling, connection points, and deletion functionality.
 */
const BaseNode: React.FC<BaseNodeProps> = ({ 
  id, 
  data, 
  children, 
  selected = false 
}) => {
  const { title, color, inputs, outputs } = data;
  const { deleteElements } = useReactFlow();

  const handleDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  // Calculate evenly distributed handle positions
  const getHandlePosition = (index: number, totalCount: number) => 
    `${(100 * (index + 1)) / (totalCount + 1)}%`;

  const renderHandle = (
    handle: { id: string; label: string },
    index: number,
    type: 'target' | 'source',
    totalCount: number
  ) => {
    const position = type === 'target' ? Position.Left : Position.Right;
    const topPosition = getHandlePosition(index, totalCount);
    const isInput = type === 'target';
    
    return (
      <React.Fragment key={handle.id}>
        <Handle
          type={type}
          position={position}
          id={handle.id}
          style={{ top: topPosition }}
          className="!bg-gray-400 !w-3 !h-3 border-2 border-white"
        />
        <label 
          className={`absolute text-xs text-gray-500 pointer-events-none ${
            isInput 
              ? '-left-3 transform -translate-x-full' 
              : '-right-3 transform translate-x-full'
          }`}
          style={{ 
            top: topPosition, 
            transform: isInput 
              ? 'translate(-100%, -50%)' 
              : 'translate(100%, -50%)' 
          }}
        >
          {handle.label}
        </label>
      </React.Fragment>
    );
  };

  return (
    <div className={`
      bg-white rounded-lg shadow-lg border-2 w-60 text-gray-800 
      transition-all duration-300 relative
      ${selected 
        ? 'border-indigo-500 shadow-xl scale-105' 
        : 'border-gray-200 hover:shadow-xl hover:scale-102'
      }
    `}>
      {/* Node header with title and delete button */}
      <div className={`${color} font-bold p-3 rounded-t-lg text-slate-800 flex justify-between items-center`}>
        <span className="truncate">{title}</span>
        <button 
          onClick={handleDelete} 
          className="p-1 rounded-full hover:bg-black/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-colors"
          aria-label={`Delete ${title} node`}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      {/* Node content area */}
      <div className="p-3 space-y-2 text-sm min-h-[40px]">
        {children}
      </div>

      {/* Input handles and labels */}
      {inputs.map((input, index) => 
        renderHandle(input, index, 'target', inputs.length)
      )}
      
      {/* Output handles and labels */}
      {outputs.map((output, index) => 
        renderHandle(output, index, 'source', outputs.length)
      )}
    </div>
  );
};

export default BaseNode;
