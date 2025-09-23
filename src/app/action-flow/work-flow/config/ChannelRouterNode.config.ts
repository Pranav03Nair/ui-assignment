/**
 * Channel Router Node's Configuration File - Main Channel Node
 */

import { NodeTypeConfig } from '../nodeRegistry';
import { ChatsCircle } from '@phosphor-icons/react';

export const channelRouterNodeConfig: NodeTypeConfig = {
  type: 'channel_router',
  label: 'Channel Router',
  description: 'Route to different channels',
  icon: ChatsCircle,
  fields: [
    {
      name: 'strategy',
      label: 'Routing Strategy',
      type: 'select',
      options: [
        { value: 'priority', label: 'Priority - Try channels in order' },
        { value: 'parallel', label: 'Parallel - Send to all channels' },
        { value: 'first_available', label: 'First Available - Use first responding channel' },
      ],
    },
    {
      name: 'channels',
      label: 'Channels',
      type: 'repeater',
      itemFields: [
        {
          name: 'channel',
          label: 'Channel',
          type: 'select',
          options: [
            { value: 'email', label: 'Email' },
            { value: 'sms', label: 'SMS' },
            { value: 'push', label: 'Push Notification' },
            { value: 'whatsapp', label: 'WhatsApp' },
          ],
        },
        { name: 'template', label: 'Template', type: 'text', placeholder: 'Template ID' },
      ],
    },
  ],
};
