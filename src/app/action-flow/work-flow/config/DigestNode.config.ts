/**
 * Digest Node's Configuration File
 */

import { NodeTypeConfig } from '../nodeRegistry';
import { Lightning } from '@phosphor-icons/react';

export const digestNodeConfig: NodeTypeConfig = {
  type: 'digest',
  label: 'Digest',
  description: 'Batch messages together',
  icon: Lightning,
  fields: [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Daily Digest', required: true },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      placeholder: 'Group notifications sent within a time period',
    },
    { name: 'tag', label: 'Tag', type: 'text', placeholder: 'daily_digest' },
    {
      name: 'notificationType',
      label: 'Notification Type',
      type: 'select',
      options: [
        { value: 'marketing', label: 'Marketing' },
        { value: 'transactional', label: 'Transactional' },
        { value: 'system', label: 'System' },
      ],
    },
  ],
};
