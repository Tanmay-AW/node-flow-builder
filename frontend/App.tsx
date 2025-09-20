import React, { useCallback, useState, useRef } from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  ReactFlowProvider,
  useReactFlow,
} from 'reactflow';
import type { Edge, OnConnect, NodeChange, EdgeChange } from 'reactflow';

import { submitPipeline } from './services/pipelineService';
import { NODE_CONFIGS } from './config/nodeConfig';
import { NODE_TYPES } from './types';
import { generateId, deepClone } from './utils';
import type { CustomNode, NodeType } from './types';

import Sidebar from './components/Sidebar';
import InputNode from './components/nodes/InputNode';
import OutputNode from './components/nodes/OutputNode';
import LLMNode from './components/nodes/LLMNode';
import TextNode from './components/nodes/TextNode';
import MathNode from './components/nodes/MathNode';
import DateNode from './components/nodes/DateNode';
import LogNode from './components/nodes/LogNode';
import RandomNode from './components/nodes/RandomNode';
import APICallNode from './components/nodes/APICallNode';

// Node type mapping for ReactFlow
const nodeTypeComponents = {
  [NODE_TYPES.INPUT]: InputNode,
  [NODE_TYPES.OUTPUT]: OutputNode,
  [NODE_TYPES.LLM]: LLMNode,
  [NODE_TYPES.TEXT]: TextNode,
  [NODE_TYPES.MATH]: MathNode,
  [NODE_TYPES.DATE]: DateNode,
  [NODE_TYPES.LOG]: LogNode,
  [NODE_TYPES.RANDOM]: RandomNode,
  [NODE_TYPES.API_CALL]: APICallNode,
};

// Use utility function for ID generation

const PipelineCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<CustomNode[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { screenToFlowPosition } = useReactFlow();

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => 
      setNodes((nodes) => applyNodeChanges(changes, nodes) as CustomNode[]),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => 
      setEdges((edges) => applyEdgeChanges(changes, edges)),
    []
  );

  const onConnect: OnConnect = useCallback(
    (connection) => 
      setEdges((edges) => addEdge(connection, edges)),
    []
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const createNodeFromDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!nodeType || !NODE_CONFIGS[nodeType]) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      // Deep clone the node configuration to avoid mutations
      const nodeConfig = deepClone(NODE_CONFIGS[nodeType]);

      const newNode: CustomNode = {
        id: generateId('node'),
        type: nodeType,
        position,
        data: nodeConfig,
      };

      setNodes((nodes) => [...nodes, newNode]);
    },
    [screenToFlowPosition]
  );

  const handlePipelineSubmit = async () => {
    setIsSubmitting(true);
    try {
      const analysis = await submitPipeline(nodes, edges);
      
      // Format the analysis message clearly
      const message = [
        'Pipeline Analysis Complete:',
        `• Nodes: ${analysis.num_nodes}`,
        `• Connections: ${analysis.num_edges}`,
        `• Valid DAG: ${analysis.is_dag ? 'Yes ✓' : 'No - Cycle detected! ✗'}`,
      ].join('\n');
      
      alert(message);
    } catch (error) {
      console.error('Pipeline submission failed:', error);
      alert('Failed to analyze pipeline. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-grow h-screen flex flex-col">
      {/* App header with submit button */}
      <header className="bg-white text-gray-800 p-4 shadow-sm z-10 flex justify-between items-center border-b border-gray-200">
        <h1 className="text-2xl font-bold">VectorShift Pipeline Builder</h1>
        <button
          onClick={handlePipelineSubmit}
          disabled={isSubmitting}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Analyzing...' : 'Submit Pipeline'}
        </button>
      </header>
      
      {/* ReactFlow canvas */}
      <div className="flex-grow" ref={canvasRef}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypeComponents}
          onDrop={createNodeFromDrop}
          onDragOver={handleDragOver}
          fitView
          className="bg-white"
        >
          <Background color="#eee" gap={24} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <div className="w-full h-screen flex font-sans text-gray-900">
    <ReactFlowProvider>
      <Sidebar />
      <PipelineCanvas />
    </ReactFlowProvider>
  </div>
);

export default App;
