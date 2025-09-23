/**
 * Delay Node's Component File
 */

'use client';

import React from 'react';
import GenericNode from '../GenericNode';
import { Node, NodeProps } from '@xyflow/react';

interface DelayNodeData extends Record<string, unknown> {
  duration?: number;
  unit?: 'seconds' | 'minutes' | 'hours' | 'days';
  description?: string;
}

type DelayNodeType = Node<DelayNodeData, 'delay'>;

export default function DelayNode({ data, selected }: NodeProps<DelayNodeType>) {
  return <GenericNode data={data} selected={selected} type="delay" />;
}
