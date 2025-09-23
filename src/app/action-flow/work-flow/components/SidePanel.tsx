/**
 * Canvas SidePanel Component File
 */

'use client';

import React, { useState, useEffect } from 'react';
import { type Node } from '@xyflow/react';
import { Button } from '@/cuteui/components/button/button';
import { Notepad } from '@phosphor-icons/react';
import GenericFormRenderer from '../GenericFormRenderer';
import { nodeRegistry } from '../nodeRegistry';

interface SidePanelProps {
  selectedNode: Node | null;
  onSave: (data: any) => void;
  onDelete: () => void;
  onClose: () => void;
}

export default function SidePanel({ selectedNode, onSave, onDelete, onClose }: SidePanelProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (!selectedNode) return;
    setFormData(selectedNode.data || {});
  }, [selectedNode]);

  const handleSave = () => {
    if (!selectedNode) return;
    onSave(formData);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this node?')) {
      onDelete();
    }
  };

  if (!selectedNode) {
    return (
      <div className="w-80 bg-background-paper border-l border-gray-300 p-6">
        <div className="flex flex-col items-center text-text-secondary">
          <Notepad size={54} className="text-primary-main mb-4" />
          <h3 className="text-xl font-semibold mb-2 text-text-primary">No Node Selected</h3>
          <p className="text-base text-text-secondary text-center">
            Click on a node to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const nodeTypeConfig = nodeRegistry.getNodeType(selectedNode.type || '');

  if (!nodeTypeConfig) {
    return (
      <div className="w-80 bg-background-paper border-l border-gray-300 p-6">
        <div className="text-center text-text-secondary">
          <div className="text-5xl mb-4 text-warning-main">📝</div>
          <h3 className="text-xl font-semibold mb-2 text-text-primary">Unsupported Node</h3>
          <p className="text-base text-text-secondary">
            This node type does not have an editor yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-background-paper border-l border-gray-300 p-6 overflow-y-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-text-primary">Edit {nodeTypeConfig.label} Node</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-text-primary transition-colors rounded-full p-1 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="bg-background-offset-weak p-4 rounded-lg">
          <p className="text-sm text-text-secondary">{nodeTypeConfig.description}</p>
        </div>
        <GenericFormRenderer
          nodeTypeConfig={nodeTypeConfig}
          initialData={formData}
          onChange={setFormData}
        />
        <div className="space-y-3 pt-4 border-t border-gray-300">
          <div className="flex gap-3">
            <Button
              text="Save Changes"
              variant="contained"
              color="light"
              onClick={handleSave}
              classname="flex-1 py-3 font-medium"
            />
          </div>
          <div className="flex gap-3">
            <Button
              text="Delete Node"
              variant="outlined"
              color="warning"
              onClick={handleDelete}
              classname="flex-1 py-3 font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
