/**
 * Generic Base Node, all custom Nodes extend/build upon this layout
 */

'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { nodeRegistry } from '../nodeRegistry';

interface GenericNodeData extends Record<string, unknown> {
  [key: string]: any;
}

interface GenericNodeProps {
  data: GenericNodeData;
  selected?: boolean;
  type: string;
}

export default function GenericNode({ data, selected, type }: GenericNodeProps) {
  const nodeConfig = nodeRegistry.getNodeType(type);

  if (!nodeConfig) {
    return (
      <div
        className={`min-w-[200px] bg-white rounded-lg shadow-md border-2 p-4 ${selected ? 'border-red-500' : 'border-gray-200'}`}
      >
        <div className="text-red-500">Unknown node type: {type}</div>
      </div>
    );
  }

  const getColorForNodeType = (nodeType: string) => {
    switch (nodeType) {
      case 'recipient':
        return 'bg-emerald-500';
      case 'condition':
        return 'bg-indigo-500';
      case 'digest':
        return 'bg-amber-500';
      case 'channel_router':
        return 'bg-purple-500';
      case 'channel_email':
      case 'channel_sms':
      case 'channel_push':
      case 'channel_whatsapp':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatFieldValue = (fieldName: string, value: any) => {
    if (value === undefined || value === null || value === '') {
      return 'Not set';
    }

    if (Array.isArray(value)) {
      return `${value.length} items`;
    }

    return String(value);
  };

  return (
    <div
      className={`min-w-[220px] bg-white rounded-lg shadow-md border-2 p-4 ${
        selected ? 'border-primary-main' : 'border-gray-200'
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-primary-main border-2 border-white"
      />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${getColorForNodeType(type)}`}></div>
          <span className="text-sm font-semibold text-gray-800">{nodeConfig.label}</span>
        </div>

        {nodeConfig.fields.length > 0 && (
          <div className="grid grid-cols-1 gap-1 text-xs">
            {nodeConfig.fields.slice(0, 4).map((field) => (
              <div key={field.name} className="flex items-center gap-2">
                <span className="text-gray-500">{field.label}:</span>
                <span
                  className={`px-2 py-1 rounded ${
                    data[field.name]
                      ? 'bg-gray-100 text-gray-700'
                      : 'bg-gray-50 text-gray-400 border border-dashed border-gray-300'
                  }`}
                >
                  {formatFieldValue(field.name, data[field.name])}
                </span>
              </div>
            ))}
            {nodeConfig.fields.length > 4 && (
              <div className="text-gray-400 text-xs">
                +{nodeConfig.fields.length - 4} more fields
              </div>
            )}
          </div>
        )}

        {type === 'condition' && (
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-700">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-green-100 text-green-700">True</span>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <span className="px-2 py-0.5 rounded bg-red-100 text-red-700">False</span>
            </div>
          </div>
        )}
      </div>

      {type === 'condition' ? (
        <>
          <Handle
            id="true"
            type="source"
            position={Position.Bottom}
            style={{ left: '25%' }}
            className="w-3 h-3 bg-primary-main border-2 border-white"
          />
          <Handle
            id="false"
            type="source"
            position={Position.Bottom}
            style={{ left: '75%' }}
            className="w-3 h-3 bg-primary-main border-2 border-white"
          />
        </>
      ) : (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 bg-primary-main border-2 border-white"
        />
      )}
    </div>
  );
}
