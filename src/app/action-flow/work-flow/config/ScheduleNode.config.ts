/**
 * Schedule Node's Configuration File
 */

import { NodeTypeConfig } from '../nodeRegistry';
import { CustomSelectOption } from '@/cuteui/components/custom-select';
import { Calendar } from '@phosphor-icons/react';

export const scheduleNodeConfig: NodeTypeConfig = {
  type: 'schedule',
  label: 'Schedule',
  description: 'Schedule workflow execution',
  icon: Calendar,
  fields: [
    {
      name: 'startDateTime',
      label: 'Start Date/Time',
      type: 'text',
      placeholder: 'YYYY-MM-DD HH:MM',
      required: true,
    },
    {
      name: 'repeat',
      label: 'Repeat',
      type: 'radio',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
      ] as CustomSelectOption[],
      defaultValue: 'no',
    },
    {
      name: 'intervalValue',
      label: 'Interval Value',
      type: 'number',
      placeholder: 'Enter interval',
    },
    {
      name: 'intervalUnit',
      label: 'Interval Unit',
      type: 'select',
      options: [
        { value: 'minutes', label: 'Minutes' },
        { value: 'hours', label: 'Hours' },
        { value: 'days', label: 'Days' },
        { value: 'weeks', label: 'Weeks' },
      ] as CustomSelectOption[],
      defaultValue: 'hours',
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      placeholder: 'Enter schedule description',
    },
  ],
};
