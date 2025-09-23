/**
 * Recipient Node's Configuration File
 */

import { NodeTypeConfig } from '../nodeRegistry';
import { Users } from '@phosphor-icons/react';
import { platforms, segments } from '../nodeRegistry';

export const recipientNodeConfig: NodeTypeConfig = {
  type: 'recipient',
  label: 'Recipients',
  description: 'Choose platform, type and segment',
  icon: Users,
  fields: [
    {
      name: 'platform',
      label: 'Customer Pool',
      type: 'select',
      options: platforms,
      placeholder: 'Select platform',
    },
    {
      name: 'recipientType',
      label: 'Recipient Type',
      type: 'radio',
      options: [
        { value: 'cohorts', label: 'Cohorts' },
        { value: 'target_audience', label: 'Target Audience' },
        { value: 'payload_based', label: 'Payload Based' },
      ],
    },
    {
      name: 'segment',
      label: 'Segment',
      type: 'select',
      options: segments,
      placeholder: 'Search or select segment',
    },
  ],
};
