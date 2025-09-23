/**
 * Core Registry File, containing type interfaces. It manages node registration and retrieval.
 */

import { CustomSelectOption } from '@/cuteui/components/custom-select';
import { CanvasContextType } from './CanvasContext';

type FieldType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'number'
  | 'date'
  | 'repeater';

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: CustomSelectOption[];
  defaultValue?: string | number | boolean | string[];
  description?: string;

  itemFields?: Omit<FormField, 'itemFields'>[];
}

export interface NodeTypeConfig {
  type: string;
  label: string;
  description: string;
  icon: React.ComponentType<any>;
  fields: FormField[];

  dependencies?: string[];

  visibilityCondition?: (context: CanvasContextType) => boolean;
}

class NodeRegistry {
  private nodeTypes: Map<string, NodeTypeConfig> = new Map();

  registerNodeType(config: NodeTypeConfig) {
    this.nodeTypes.set(config.type, config);
  }

  getNodeType(type: string): NodeTypeConfig | undefined {
    return this.nodeTypes.get(type);
  }

  getAllNodeTypes(): NodeTypeConfig[] {
    return Array.from(this.nodeTypes.values());
  }

  getNodeTypesForPalette(
    context?: CanvasContextType
  ): { type: string; label: string; description: string; icon: React.ComponentType<any> }[] {
    const allTypes = Array.from(this.nodeTypes.values());

    if (!context) {
      return allTypes.map(({ type, label, description, icon }) => ({
        type,
        label,
        description,
        icon,
      }));
    }

    const visibleTypes = allTypes.filter((nodeType) => {
      if (nodeType.visibilityCondition && !nodeType.visibilityCondition(context)) {
        return false;
      }

      if (nodeType.type.startsWith('channel_') && nodeType.type !== 'channel_router') {
        if (context.selectedNode && context.selectedNode.type === 'channel_router') {
          return true;
        }
        return false;
      }

      if (nodeType.dependencies) {
        const nodeTypesPresent = context.getNodeTypesPresent();
        return nodeType.dependencies.every((dep) => nodeTypesPresent.includes(dep));
      }

      return true;
    });

    return visibleTypes.map(({ type, label, description, icon }) => ({
      type,
      label,
      description,
      icon,
    }));
  }
}

export const nodeRegistry = new NodeRegistry();

export const tagOptions: CustomSelectOption[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'reminder', label: 'Reminder' },
];

export const notificationTypeOptions: CustomSelectOption[] = [
  { value: 'email', label: 'Email' },
  { value: 'push', label: 'Push Notification' },
  { value: 'sms', label: 'SMS' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'in-app', label: 'In-App' },
];

export const platforms: CustomSelectOption[] = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'facebook', label: 'Facebook' },
];

export const segments: CustomSelectOption[] = [
  { value: 'active_users', label: 'Active Users' },
  { value: 'new_signups', label: 'New Signups' },
  { value: 'churn_risk', label: 'Churn Risk' },
  { value: 'high_value', label: 'High Value' },
];

export const dataProperties: CustomSelectOption[] = [
  { value: 'user_type', label: 'User Type' },
  { value: 'country', label: 'Country' },
  { value: 'age', label: 'Age' },
  { value: 'signup_source', label: 'Signup Source' },
];

export const operators: CustomSelectOption[] = [
  { value: 'eq', label: 'is equal to' },
  { value: 'neq', label: 'is not equal to' },
  { value: 'gt', label: '>' },
  { value: 'gte', label: '>=' },
  { value: 'lt', label: '<' },
  { value: 'lte', label: '<=' },
  { value: 'contains', label: 'contains' },
];
