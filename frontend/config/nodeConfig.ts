import { NODE_TYPES } from '../types';
import type { NodeData, NodeType } from '../types';

// Centralized node configurations to eliminate repetition
export const NODE_CONFIGS: Record<NodeType, NodeData> = {
  [NODE_TYPES.INPUT]: {
    title: 'Input Data',
    color: 'bg-sky-300',
    inputs: [],
    outputs: [{ id: 'out-1', label: 'Data' }],
  },
  
  [NODE_TYPES.OUTPUT]: {
    title: 'Final Output',
    color: 'bg-rose-300',
    inputs: [{ id: 'in-1', label: 'Result' }],
    outputs: [],
  },
  
  [NODE_TYPES.LLM]: {
    title: 'LLM Prompt',
    color: 'bg-violet-300',
    inputs: [
      { id: 'in-prompt', label: 'Prompt' },
      { id: 'in-context', label: 'Context' },
    ],
    outputs: [{ id: 'out-1', label: 'Response' }],
  },
  
  [NODE_TYPES.TEXT]: {
    title: 'Text Template',
    color: 'bg-emerald-300',
    inputs: [{ id: 'base-in', label: 'Input' }],
    outputs: [{ id: 'out-1', label: 'Text' }],
    text: 'New text {{variable}}',
  },
  
  [NODE_TYPES.MATH]: {
    title: 'Math Operation',
    color: 'bg-yellow-300',
    inputs: [
      { id: 'a', label: 'A' },
      { id: 'b', label: 'B' },
    ],
    outputs: [{ id: 'res', label: 'Result' }],
  },
  
  [NODE_TYPES.DATE]: {
    title: 'Current Date',
    color: 'bg-teal-300',
    inputs: [],
    outputs: [{ id: 'date', label: 'Date' }],
  },
  
  [NODE_TYPES.LOG]: {
    title: 'Log Value',
    color: 'bg-slate-300',
    inputs: [{ id: 'in', label: 'Value' }],
    outputs: [],
  },
  
  [NODE_TYPES.RANDOM]: {
    title: 'Random Number',
    color: 'bg-pink-300',
    inputs: [],
    outputs: [{ id: 'num', label: 'Number' }],
  },
  
  [NODE_TYPES.API_CALL]: {
    title: 'API Call',
    color: 'bg-orange-300',
    inputs: [
      { id: 'url', label: 'URL' },
      { id: 'payload', label: 'Payload' },
    ],
    outputs: [
      { id: 'response', label: 'Response' },
      { id: 'status', label: 'Status' },
    ],
  },
};

// Sidebar display configuration
export const SIDEBAR_NODES = [
  { type: NODE_TYPES.INPUT, label: 'Input Data' },
  { type: NODE_TYPES.OUTPUT, label: 'Output Data' },
  { type: NODE_TYPES.LLM, label: 'LLM Prompt' },
  { type: NODE_TYPES.TEXT, label: 'Text Template' },
  { type: NODE_TYPES.API_CALL, label: 'API Call' },
  { type: NODE_TYPES.DATE, label: 'Date Node' },
  { type: NODE_TYPES.RANDOM, label: 'Random Number' },
  { type: NODE_TYPES.MATH, label: 'Math Operation' },
  { type: NODE_TYPES.LOG, label: 'Log Value' },
];