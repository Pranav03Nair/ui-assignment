/**
 * Channel Node's Component File - Child Channel Nodes
 */

'use client';

import React from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';

interface ChannelNodeData extends Record<string, unknown> {
  template?: string;
  subject?: string;
  body?: string;
}

type AnyChannelNode = Node<
  ChannelNodeData,
  'channel_email' | 'channel_sms' | 'channel_push' | 'channel_whatsapp'
>;

const labelByType: Record<string, string> = {
  channel_email: 'Email',
  channel_sms: 'SMS',
  channel_push: 'Push',
  channel_whatsapp: 'WhatsApp',
};

export default function ChannelNode({ data, selected, type }: NodeProps<AnyChannelNode>) {
  const label = labelByType[type || 'channel_email'] || 'Channel';

  return (
    <div
      className={`min-w-[240px] bg-white rounded-lg shadow-md border-2 p-4 ${selected ? 'border-primary-main' : 'border-gray-200'}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-primary-main border-2 border-white"
      />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
          <span className="text-sm font-semibold text-gray-800">{label} Channel</span>
        </div>

        <div className="text-xs text-gray-600">
          {(data.subject as string) || (data.template as string) || 'Not configured'}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-primary-main border-2 border-white"
      />
    </div>
  );
}
