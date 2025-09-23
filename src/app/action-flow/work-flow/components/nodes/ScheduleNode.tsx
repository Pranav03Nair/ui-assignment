/**
 * Schedule Node's Component File
 */

'use client';

import React from 'react';
import GenericNode from '../GenericNode';
import { Node, NodeProps } from '@xyflow/react';

interface ScheduleNodeData extends Record<string, unknown> {
  startDateTime?: string;
  repeat?: 'yes' | 'no';
  intervalValue?: number;
  intervalUnit?: 'minutes' | 'hours' | 'days' | 'weeks';
  description?: string;
}

type ScheduleNodeType = Node<ScheduleNodeData, 'schedule'>;

export default function ScheduleNode({ data, selected }: NodeProps<ScheduleNodeType>) {
  return <GenericNode data={data} selected={selected} type="schedule" />;
}
