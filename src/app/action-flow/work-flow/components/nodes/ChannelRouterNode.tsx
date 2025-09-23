/**
 * Channel Router Node's Component File - Parent Channel Node
 */

'use client';

import React from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';

interface ChannelItem extends Record<string, unknown> {
  channel?: 'email' | 'sms' | 'push' | 'whatsapp' | string;
  template?: string;
}

interface ChannelRouterData extends Record<string, unknown> {
  strategy?: 'priority' | 'parallel' | 'first_available';
  channels?: ChannelItem[];
}

type ChannelRouterNodeType = Node<ChannelRouterData, 'channel_router'>;

const channelLabel: Record<string, string> = {
  email: 'Email',
  sms: 'SMS',
  push: 'Push',
  whatsapp: 'WhatsApp',
};

export default function ChannelRouterNode({ data, selected }: NodeProps<ChannelRouterNodeType>) {
  const items = Array.isArray(data.channels) ? data.channels : [];
  const strategy = data.strategy || 'priority';

  return (
    <div
      className={`min-w-[280px] bg-white rounded-lg shadow-md border-2 p-4 ${selected ? 'border-primary-main' : 'border-gray-200'}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-primary-main border-2 border-white"
      />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
          <span className="text-sm font-semibold text-gray-800">Channel Router</span>
        </div>

        <div className="text-xs text-gray-600">
          Strategy: <span className="font-medium text-gray-800">{strategy}</span>
        </div>

        <div className="space-y-1 text-xs text-gray-700">
          {items.length === 0 && <div className="italic text-gray-400">No channels configured</div>}
          {items.slice(0, 4).map((c, i) => (
            <div key={i} className="flex items-center justify-between truncate">
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-800">
                {channelLabel[c.channel as string] || (c.channel as string) || 'channel'}
              </span>
              {c.template && (
                <span className="ml-2 text-gray-500 truncate">{String(c.template)}</span>
              )}
            </div>
          ))}
          {items.length > 4 && <div className="text-gray-500">+{items.length - 4} more</div>}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-700">
        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700">Outputs</span>
      </div>

      {items.slice(0, 4).map((c, i) => (
        <Handle
          key={i}
          id={String(c.channel || `ch-${i}`)}
          type="source"
          position={Position.Bottom}
          style={{ left: `${((i + 1) / (Math.min(items.length, 4) + 1)) * 100}%` }}
          className="w-3 h-3 bg-primary-main border-2 border-white"
        />
      ))}
    </div>
  );
}
