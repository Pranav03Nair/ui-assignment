/**
 * Component Name: [canvas.tsx]
 *
 * Description:
 * Workflow Canvas Component. Draggable Canvas with its own set of custom nodes, handlers, Node Manager and Navbar
 *
 * Routing:
 * Routed from src\app\action-flow\components\ActionFlowPane.tsx
 *
 * State:
 * `selectedNode`: Set and Store Selected Node in the Canvas
 * `reactFlowInstance`: Sets and Stores the ReactFlow Instance, used for controlling the canvas
 *
 * Side Effects:
 * - `useEffect` to Render Workflow by Id and store Nodes and Edges on edit
 * - `useEffect` to delete Node/s on Keypress `Backspace`
 *
 * External Dependencies:
 * - `@xyflow/react` aka ReactFlow: Used to render the canvas
 *
 * Returns:
 * React Work Flow Canvas Component
 *
 * @returns {export default function Canvas({...props}:{...propTypes}){...Code}}
 */

'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
  type ReactFlowInstance,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CanvasProvider, type CanvasContextType } from './CanvasContext';

// Canvas UI Imports
import SidePanel from './components/SidePanel';
import NodePalette from './components/NodePalette';
import { CanvasNavbar } from './components/CanvasNavbar';

// Persistance Imports
import {
  exportWorkflowAsJSON,
  createOrUpdateWorkflow,
} from './services/workflowPersistence.service';

import { nodeRegistry } from './nodeRegistry';
import { registerAllNodeTypes, nodeTypes } from './services/nodeRegistration.service';
registerAllNodeTypes();

// Hides the `reactFlow` watermark
const proOptions = { hideAttribution: true };

// All the nodes and edges of the canvas
const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

// Workflow Navbar Functionality/Logic
const WorkflowNavbar = ({ onBack, workflowId }: { onBack: () => void; workflowId?: string }) => {
  const reactFlow = useReactFlow();

  const handleSave = useCallback(() => {
    const nodes = reactFlow.getNodes();
    const edges = reactFlow.getEdges();

    const workflowData = {
      nodes,
      edges,
      workflowName: 'Action Flow',
      createdAt: new Date().toISOString(),
    };

    const title = prompt('Enter a title for this workflow', 'Action Flow') || 'Action Flow';
    const id = createOrUpdateWorkflow(title, workflowData, workflowId);
    alert(`Workflow saved as "${title}" (id: ${id})`);
  }, [reactFlow, workflowId]);

  const handleExport = useCallback(() => {
    const nodes = reactFlow.getNodes();
    const edges = reactFlow.getEdges();

    const workflowData = {
      nodes,
      edges,
      workflowName: 'Action Flow',
      createdAt: new Date().toISOString(),
    };

    const filename = 'action_flow.json';
    const success = exportWorkflowAsJSON(workflowData, filename);
    if (success) {
      alert('Workflow exported successfully!');
    } else {
      alert('Failed to export workflow.');
    }
  }, [reactFlow]);

  return <CanvasNavbar onBack={onBack} onSave={handleSave} onExport={handleExport} />;
};

export default function Canvas({
  openWorkflowId,
  onExit,
}: {
  openWorkflowId?: string;
  onExit?: () => void;
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const nodeIdRef = useRef(0);

  const handleBack = useCallback(() => {
    if (onExit) onExit();
    else window.location.href = '/action-flow';
  }, [onExit]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // Currently EdgeClick only does Deletion
  const onEdgeClick = useCallback(
    (_event: React.MouseEvent, edge: Edge) => {
      if (window.confirm('Delete this connection?')) {
        setEdges((eds) => eds.filter((e) => e.id !== edge.id));
      }
    },
    [setEdges]
  );

  // Populate Node with Data
  const onSaveNode = useCallback(
    (nodeData: any) => {
      if (selectedNode) {
        setNodes((nds) =>
          nds.map((node) =>
            node.id === selectedNode.id ? { ...node, data: { ...node.data, ...nodeData } } : node
          )
        );
      }
    },
    [selectedNode, setNodes]
  );

  const addNode = useCallback(
    (nodeType: string) => {
      if (!reactFlowInstance) return;

      const id = `node-${++nodeIdRef.current}`;
      const position = { x: 100, y: 100 };

      const nodeConfig = nodeRegistry.getNodeType(nodeType);
      const defaultData: Record<string, any> = {};

      if (nodeConfig) {
        nodeConfig.fields.forEach((field) => {
          defaultData[field.name] = field.defaultValue || '';
        });
      }

      const newNode: Node = {
        id,
        type: nodeType,
        position,
        data: defaultData,
      };

      setNodes((nds) => [...nds, newNode]);

      // Ensures the newNode appears at the top of existing Nodes
      newNode.selected = true;
      setSelectedNode(newNode);
      newNode.selected = false;
    },
    [reactFlowInstance, setNodes]
  );

  // Render Workflow by Id and store Nodes and Edges on edit
  useEffect(() => {
    if (!openWorkflowId) return;
    try {
      const raw = localStorage.getItem('workflow:' + openWorkflowId);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Array.isArray(data.nodes)) setNodes(data.nodes);
      if (Array.isArray(data.edges)) setEdges(data.edges);
    } catch (e) {
      console.error('Failed to load workflow', e);
    }
  }, [openWorkflowId, setNodes, setEdges]);

  const deleteNode = useCallback(() => {
    if (!selectedNode) return;

    setNodes((nds) => nds.filter((node) => node.id !== selectedNode.id));
    setEdges((eds) =>
      eds.filter((edge) => edge.source !== selectedNode.id && edge.target !== selectedNode.id)
    );
    setSelectedNode(null);
  }, [selectedNode, setNodes, setEdges]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Backspace') {
        if (selectedNode && event.target === document.body) {
          event.preventDefault();
          deleteNode();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, deleteNode]);

  const canvasContextValue: CanvasContextType = {
    nodes,
    selectedNode,
    addNode: (node: Node) => setNodes((nds) => [...nds, node]),
    removeNode: (nodeId: string) => setNodes((nds) => nds.filter((n) => n.id !== nodeId)),
    updateNode: (updatedNode: Node) =>
      setNodes((nds) => nds.map((n) => (n.id === updatedNode.id ? updatedNode : n))),
    getNodeTypesPresent: () => {
      return Array.from(new Set(nodes.map((node) => node.type || '')));
    },
  };

  return (
    <CanvasProvider value={canvasContextValue}>
      <div className="flex min-h-screen relative">
        <NodePalette onAddNode={addNode} />

        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            onInit={setReactFlowInstance}
            nodeTypes={nodeTypes}
            fitView
            proOptions={proOptions}
            className="bg-gray-50"
          >
            <WorkflowNavbar onBack={handleBack} workflowId={openWorkflowId} />

            <Background />
            <Controls
              className="custom-controls gap-3"
              position="bottom-center"
              orientation="horizontal"
            />
          </ReactFlow>
        </div>

        <SidePanel
          selectedNode={selectedNode}
          onSave={onSaveNode}
          onDelete={deleteNode}
          onClose={() => setSelectedNode(null)}
        />
      </div>
    </CanvasProvider>
  );
}
