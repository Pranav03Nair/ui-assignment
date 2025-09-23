/**
 * Condition Node's Configuration File
 */

import { NodeTypeConfig, dataProperties, operators } from '../nodeRegistry';
import { Graph } from '@phosphor-icons/react';

export const conditionNodeConfig: NodeTypeConfig = {
  type: 'condition',
  label: 'Conditions',
  description: 'Route based on data properties',
  icon: Graph,
  fields: [
    { name: 'conditionName', label: 'Group Name', type: 'text', placeholder: 'User Status Check' },
    {
      name: 'combinator',
      label: 'Logic',
      type: 'radio',
      options: [
        { value: 'AND', label: 'AND' },
        { value: 'OR', label: 'OR' },
      ],
    },
    {
      name: 'conditions',
      label: 'Conditions',
      type: 'repeater',
      itemFields: [
        {
          name: 'dataProperty',
          label: 'Property',
          type: 'select',
          options: dataProperties,
          placeholder: 'Select property',
        },
        {
          name: 'operator',
          label: 'Operator',
          type: 'select',
          options: operators,
          placeholder: 'Select operator',
        },
        { name: 'value', label: 'Value', type: 'text', placeholder: 'Enter value' },
      ],
    },
  ],
};
