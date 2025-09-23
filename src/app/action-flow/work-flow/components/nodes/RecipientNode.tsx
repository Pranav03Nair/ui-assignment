/**
 * Recipient Node's Component File
 */

'use client';

import React from 'react';
import GenericNode from '../GenericNode';
import { type Node, type NodeProps } from '@xyflow/react';

export type RecipientType = 'cohorts' | 'target_audience' | 'payload_based' | '';

export interface RecipientNodeData extends Record<string, unknown> {
  platform: string;
  recipientType: RecipientType;
  segment: string;
}

type RecipientNode = Node<RecipientNodeData, 'recipient'>;

export default function RecipientNode({ data, selected }: NodeProps<RecipientNode>) {
  return <GenericNode data={data} selected={selected} type="recipient" />;
}
