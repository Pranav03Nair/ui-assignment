/**
 * Channel Node's Configuration File - Child Channel Nodes
 */

import { NodeTypeConfig, FormField } from '../nodeRegistry';
import {
  WhatsappLogoIcon,
  EnvelopeOpen,
  ChatCenteredDots,
  BellRinging,
} from '@phosphor-icons/react';

const commonFields: FormField[] = [
  { name: 'template', label: 'Template', type: 'text', placeholder: 'Template ID or name' },
  { name: 'subject', label: 'Subject/Title', type: 'text', placeholder: 'Subject or title' },
  { name: 'body', label: 'Body/Message', type: 'textarea', placeholder: 'Message body' },
];

export const emailChannelConfig: NodeTypeConfig = {
  type: 'channel_email',
  label: 'Email',
  description: 'Send email via provider',
  icon: EnvelopeOpen,
  fields: [
    ...commonFields,
    { name: 'from', label: 'From', type: 'text', placeholder: 'no-reply@example.com' },
    { name: 'replyTo', label: 'Reply-To', type: 'text', placeholder: 'support@example.com' },
  ],
};

export const smsChannelConfig: NodeTypeConfig = {
  type: 'channel_sms',
  label: 'SMS',
  description: 'Send SMS via provider',
  icon: ChatCenteredDots,
  fields: [
    ...commonFields,
    { name: 'senderId', label: 'Sender ID', type: 'text', placeholder: 'DOKAAI' },
  ],
};

export const pushChannelConfig: NodeTypeConfig = {
  type: 'channel_push',
  label: 'Push',
  description: 'Send mobile push notification',
  icon: BellRinging,
  fields: [
    ...commonFields,
    { name: 'deepLink', label: 'Deep Link', type: 'text', placeholder: 'app://path' },
  ],
};

export const whatsappChannelConfig: NodeTypeConfig = {
  type: 'channel_whatsapp',
  label: 'WhatsApp',
  description: 'Send WhatsApp message',
  icon: WhatsappLogoIcon,
  fields: [
    ...commonFields,
    { name: 'templateLanguage', label: 'Template Language', type: 'text', placeholder: 'en' },
  ],
};
