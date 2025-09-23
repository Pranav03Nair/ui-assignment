/**
 * Delay Node's Configuration File
 */

import { NodeTypeConfig } from '../nodeRegistry';
import { CustomSelectOption } from '@/cuteui/components/custom-select';
import { Timer } from '@phosphor-icons/react';

export const delayNodeConfig: NodeTypeConfig = {
  type: 'delay',
  label: 'Delay',
  description: 'Add a time delay in workflow',
  icon: Timer,
  fields: [
    {
      name: 'duration',
      label: 'Duration',
      type: 'number',
      placeholder: 'Enter delay duration',
      required: true,
    },
    {
      name: 'unit',
      label: 'Time Unit',
      type: 'select',
      options: [
        { value: 'seconds', label: 'Seconds' },
        { value: 'minutes', label: 'Minutes' },
        { value: 'hours', label: 'Hours' },
        { value: 'days', label: 'Days' },
      ] as CustomSelectOption[],
      defaultValue: 'minutes',
      required: true,
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      placeholder: 'Enter delay description',
    },
  ],
};
