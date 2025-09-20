
import type { Node, Edge } from 'reactflow';

export interface NodeHandle {
  id: string;
  label: string;
  isDynamic?: boolean; // For dynamically generated handles (e.g., TextNode variables)
}

export interface NodeData {
  title: string;
  color: string;
  inputs: NodeHandle[];
  outputs: NodeHandle[];
  text?: string; // For TextNode content
}

// Predefined node type constants for better type safety
export const NODE_TYPES = {
  INPUT: 'inputNode',
  OUTPUT: 'outputNode',
  LLM: 'llmNode',
  TEXT: 'textNode',
  MATH: 'mathNode',
  DATE: 'dateNode',
  LOG: 'logNode',
  RANDOM: 'randomNode',
  API_CALL: 'apiCallNode',
} as const;

export type NodeType = typeof NODE_TYPES[keyof typeof NODE_TYPES];

export type CustomNode = Node<NodeData>;
export type CustomEdge = Edge;

// Pipeline analysis response from backend
export interface PipelineAnalysis {
  num_nodes: number;
  num_edges: number;
  is_dag: boolean;
}
