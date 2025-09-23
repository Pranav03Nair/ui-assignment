/**
 * Handles the Provider Context for ReactFlow/Canvas.
 * Prevents Prop Drilling, State Sharing
 */
'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { Node } from '@xyflow/react';

export interface CanvasContextType {
  nodes: Node[];
  selectedNode: Node | null;
  addNode: (node: Node) => void;
  removeNode: (nodeId: string) => void;
  updateNode: (node: Node) => void;
  getNodeTypesPresent: () => string[];
}

export const CanvasContext = createContext<CanvasContextType | undefined>(undefined);

export const CanvasProvider: React.FC<{
  children: ReactNode;
  value: CanvasContextType;
}> = ({ children, value }) => {
  return <CanvasContext.Provider value={value}>{children}</CanvasContext.Provider>;
};

export const useCanvas = (): CanvasContextType => {
  const context = useContext(CanvasContext);
  if (context === undefined) {
    throw new Error('useCanvas must be used within a CanvasProvider');
  }
  return context;
};
