/**
 * Digest Node's Component File
 */

'use client';

import React from 'react';
import GenericNode from '../GenericNode';
import { type Node, type NodeProps } from '@xyflow/react';

interface DigestNodeData extends Record<string, unknown> {
  name: string;
  description: string;
  tag: string;
  notificationType: string;
}

type DigestNode = Node<DigestNodeData, 'digest'>;

export default function DigestNode({ data, selected }: NodeProps<DigestNode>) {
  return <GenericNode data={data} selected={selected} type="digest" />;
}
