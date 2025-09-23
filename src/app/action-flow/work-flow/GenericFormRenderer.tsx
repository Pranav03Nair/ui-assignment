/**
 * Component Name: [GenericFormRenderer.tsx]
 *
 * Description:
 * Used to dynamically render Node respective forms for editing the node properties
 *
 *
 * State:
 * - `formData`: Set and Store formData; a map of all the field names and values of the target node.
 *
 * Side Effects:
 * - `useEffect`: Sets the node data into the form, on initial load
 *
 * External Dependencies:
 * - cuteui
 * - phosphorReact Icons
 *
 * Returns:
 *
 * @returns {}
 */

'use client';

import React, { useState, useEffect } from 'react';
import { TextField } from '@/cuteui/components/textfield';
import { CustomSelect } from '@/cuteui/components/custom-select';
import RadioChip from '@/cuteui/components/chip/RadioChip';
import { NodeTypeConfig, FormField } from './nodeRegistry';
import { Button } from '@/cuteui/components/button/button';

interface GenericFormRendererProps {
  nodeTypeConfig: NodeTypeConfig;
  initialData: Record<string, any>;
  onChange: (data: Record<string, any>) => void;
}

export default function GenericFormRenderer({
  nodeTypeConfig,
  initialData,
  onChange,
}: GenericFormRendererProps) {
  const [formData, setFormData] = useState<Record<string, any>>(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleInputChange = (field: FormField) => {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newValue = event.target.value;
      const newData = { ...formData, [field.name]: newValue };
      setFormData(newData);
      onChange(newData);
    };
  };

  const handleSelectChange = (field: FormField) => {
    return (event: any) => {
      const newValue = event.target.value;
      const newData = { ...formData, [field.name]: newValue };
      setFormData(newData);
      onChange(newData);
    };
  };

  const handleRadioChange = (field: FormField, value: string) => {
    const newData = { ...formData, [field.name]: value };
    setFormData(newData);
    onChange(newData);
  };

  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'text':
        return (
          <TextField
            labelName={field.label}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={handleInputChange(field)}
            required={field.required}
          />
        );

      case 'textarea':
        return (
          <div className="space-y-2">
            <label className="text-base font-semibold text-text-primary">
              {field.label} {field.required && <span className="text-error-main">*</span>}
            </label>
            <textarea
              placeholder={field.placeholder}
              value={formData[field.name] || ''}
              onChange={handleInputChange(field)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-background-default text-text-primary placeholder-text-secondary focus:ring-2 focus:ring-primary-main focus:border-transparent resize-none shadow-sm"
              rows={4}
              required={field.required}
            />
            {field.description && (
              <p className="text-sm text-text-secondary">{field.description}</p>
            )}
          </div>
        );

      case 'select':
        return (
          <div className="space-y-2">
            <label className="text-base font-semibold text-text-primary">
              {field.label} {field.required && <span className="text-error-main">*</span>}
            </label>
            <CustomSelect
              options={field.options || []}
              value={formData[field.name] || ''}
              onChange={handleSelectChange(field)}
              placeholder={field.placeholder}
              showSearch
            />
            {field.description && (
              <p className="text-sm text-text-secondary">{field.description}</p>
            )}
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-3">
            <label className="text-base font-semibold text-text-primary">{field.label}</label>
            <div className="flex flex-wrap gap-3">
              {field.options?.map((option) => (
                <div
                  key={option.value}
                  onClick={() => handleRadioChange(field, option.value)}
                  className="cursor-pointer"
                >
                  <RadioChip
                    value={option.value}
                    label={option.label}
                    checked={formData[field.name] === option.value}
                  />
                </div>
              ))}
            </div>
            {field.description && (
              <p className="text-sm text-text-secondary">{field.description}</p>
            )}
          </div>
        );

      case 'repeater': {
        const items: any[] = Array.isArray(formData[field.name]) ? formData[field.name] : [];

        const addItem = () => {
          const newItems = [...items, {}];
          const newData = { ...formData, [field.name]: newItems };
          setFormData(newData);
          onChange(newData);
        };

        const removeItem = (idx: number) => {
          const newItems = items.filter((_, i) => i !== idx);
          const newData = { ...formData, [field.name]: newItems };
          setFormData(newData);
          onChange(newData);
        };

        const updateItem = (idx: number, subFieldName: string, value: any) => {
          const newItems = items.map((it, i) =>
            i === idx ? { ...it, [subFieldName]: value } : it
          );
          const newData = { ...formData, [field.name]: newItems };
          setFormData(newData);
          onChange(newData);
        };

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-base font-semibold text-text-primary">{field.label}</label>
              <Button
                text="Add Item"
                variant="outlined"
                color="light"
                onClick={addItem}
                classname="!w-auto px-4 py-2 h-10 font-medium"
              />
            </div>

            {field.description && (
              <p className="text-sm text-text-secondary">{field.description}</p>
            )}

            <div className="space-y-4">
              {items.length === 0 && (
                <div className="text-sm text-text-secondary italic bg-background-offset-weak p-4 rounded-lg text-center">
                  No items added yet. Click `&quot;`Add Item`&quot;` to get started.
                </div>
              )}

              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-gray-300 bg-background-default space-y-3 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-semibold text-text-primary">
                      {field.label} #{idx + 1}
                    </h4>
                    <Button
                      text="Remove"
                      variant="text"
                      color="error"
                      onClick={() => removeItem(idx)}
                      classname="!w-auto px-3 py-1 h-8 font-medium"
                    />
                  </div>

                  <div className="space-y-3">
                    {field.itemFields?.map((sub) => {
                      if (sub.type === 'select') {
                        return (
                          <div key={sub.name} className="space-y-2">
                            <label className="text-sm font-medium text-text-primary">
                              {sub.label}
                            </label>
                            <CustomSelect
                              options={sub.options || []}
                              value={item[sub.name] || ''}
                              onChange={(e: any) => updateItem(idx, sub.name, e.target.value)}
                              placeholder={sub.placeholder}
                              showSearch
                            />
                          </div>
                        );
                      }
                      return (
                        <TextField
                          key={sub.name}
                          labelName={sub.label}
                          placeholder={sub.placeholder}
                          value={item[sub.name] || ''}
                          onChange={(e) => updateItem(idx, sub.name, e.target.value)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      default:
        return (
          <TextField
            labelName={field.label}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={handleInputChange(field)}
            required={field.required}
            className="shadow-sm"
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      {nodeTypeConfig.fields.map((field) => (
        <div key={field.name}>{renderField(field)}</div>
      ))}
    </div>
  );
}
