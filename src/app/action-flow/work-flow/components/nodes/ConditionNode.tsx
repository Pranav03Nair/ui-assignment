/**
 * Condition Node's Component File
 */

'use client';

import React from 'react';
import GenericNode from '../GenericNode';
import { type Node, type NodeProps } from '@xyflow/react';

interface ConditionDataItem extends Record<string, unknown> {
  dataProperty?: string;
  operator?: string;
  value?: string;
}

interface ConditionData extends Record<string, unknown> {
  conditionName?: string;
  combinator?: 'AND' | 'OR';
  conditions?: ConditionDataItem[];
}

type ConditionNode = Node<ConditionData, 'condition'>;

export default function ConditionNode({ data, selected }: NodeProps<ConditionNode>) {
  return <GenericNode data={data} selected={selected} type="condition" />;
}
