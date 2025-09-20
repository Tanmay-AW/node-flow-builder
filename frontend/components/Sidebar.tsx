import React, { useState } from 'react';
import { SIDEBAR_NODES, NODE_CONFIGS } from '../config/nodeConfig';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className={`flex-shrink-0 bg-white border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className="flex flex-col h-full">
        {/* Sidebar header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!isCollapsed && <h2 className="font-bold text-lg text-gray-700">Node Library</h2>}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="p-1 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6 text-gray-600" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isCollapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} 
              />
            </svg>
          </button>
        </div>
        
        {/* Node list */}
        {!isCollapsed && (
          <div className="p-4 space-y-3 overflow-y-auto">
            {SIDEBAR_NODES.map(({ type, label }) => {
              const nodeConfig = NODE_CONFIGS[type];
              return (
                <div
                  key={type}
                  onDragStart={(event) => handleDragStart(event, type)}
                  draggable
                  className={`p-3 rounded-lg cursor-grab flex items-center text-slate-800 transition-transform transform hover:scale-105 shadow-md hover:shadow-lg ${nodeConfig.color}`}
                >
                  <span className="font-semibold text-sm">{label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
