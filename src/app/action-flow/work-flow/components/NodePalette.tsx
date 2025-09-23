/**
 * Canvas NodePalette Component File
 */

'use client';

import React, { useContext } from 'react';
import { nodeRegistry } from '../nodeRegistry';
import { CanvasContext } from '../CanvasContext';

interface NodePaletteProps {
  onAddNode: (nodeType: string) => void;
}

export default function NodePalette({ onAddNode }: NodePaletteProps) {
  const canvasContext = useContext(CanvasContext);
  const { nodes, selectedNode } = canvasContext || { nodes: [], selectedNode: null };
  const mockContext = {
    nodes,
    selectedNode,
    getNodeTypesPresent: () => {
      return Array.from(new Set(nodes.map((node) => node.type || '')));
    },
  } as any;

  const nodeTypes = nodeRegistry.getNodeTypesForPalette(mockContext);

  return (
    <div className="fixed left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-xl shadow-lg border border-gray-200 p-2 z-10 flex flex-col items-center gap-4">
      {nodeTypes.map((nodeType) => {
        const IconComponent = nodeType.icon;
        return (
          <div
            key={nodeType.type}
            className="group cursor-pointer flex flex-col items-center p-2 rounded-lg border border-white hover:border-gray-50 transition-all duration-200"
            onClick={() => onAddNode(nodeType.type)}
            title={`${nodeType.label}: ${nodeType.description}`}
          >
            <div className="mb-1">
              <IconComponent size={24} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
