/**
 * Service File for unified Handling of Custom Nodes and their Configuration Files
 */

import { nodeRegistry } from '../nodeRegistry';

import { digestNodeConfig } from '../config/DigestNode.config';
import { recipientNodeConfig } from '../config/RecipientNode.config';
import { conditionNodeConfig } from '../config/ConditionNode.config';
import { channelRouterNodeConfig } from '../config/ChannelRouterNode.config';
import { delayNodeConfig } from '../config/DelayNode.config';
import { scheduleNodeConfig } from '../config/ScheduleNode.config';
import {
  emailChannelConfig,
  smsChannelConfig,
  pushChannelConfig,
  whatsappChannelConfig,
} from '../config/ChannelNode.config';

import DigestNode from '../components/nodes/DigestNode';
import RecipientNode from '../components/nodes/RecipientNode';
import ConditionNode from '../components/nodes/ConditionNode';
import ChannelRouterNode from '../components/nodes/ChannelRouterNode';
import DelayNode from '../components/nodes/DelayNode';
import ScheduleNode from '../components/nodes/ScheduleNode';
import ChannelNode from '../components/nodes/ChannelNode';

export const registerAllNodeTypes = () => {
  nodeRegistry.registerNodeType(digestNodeConfig);
  nodeRegistry.registerNodeType(recipientNodeConfig);
  nodeRegistry.registerNodeType(conditionNodeConfig);
  nodeRegistry.registerNodeType(channelRouterNodeConfig);
  nodeRegistry.registerNodeType(delayNodeConfig);
  nodeRegistry.registerNodeType(scheduleNodeConfig);
  nodeRegistry.registerNodeType(emailChannelConfig);
  nodeRegistry.registerNodeType(smsChannelConfig);
  nodeRegistry.registerNodeType(pushChannelConfig);
  nodeRegistry.registerNodeType(whatsappChannelConfig);
};

export const nodeTypes = {
  digest: DigestNode,
  recipient: RecipientNode,
  condition: ConditionNode,
  channel_router: ChannelRouterNode,
  delay: DelayNode,
  schedule: ScheduleNode,
  channel_email: ChannelNode,
  channel_sms: ChannelNode,
  channel_push: ChannelNode,
  channel_whatsapp: ChannelNode,
} as const;
