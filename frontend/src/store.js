import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (!newIDs[type]) newIDs[type] = 0;
    newIDs[type]++;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  nodeIDs: {},

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    set({ edges: addEdge({ ...connection, type: 'smoothstep', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } }, get().edges) });
  },
}));
