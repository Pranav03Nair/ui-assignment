import { InputLabel, Typography } from '@mui/material';
import React from 'react';

import { cn } from '@/cuteui/lib/cn';

interface TextAreaProps {
  labelName: string;
  placeholder?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  error?: boolean;
  errorMessage?: string;
  required?: boolean;
  width?: string;
  height?: string;
  className?: string;
  labelClassName?: string;
  name?: string;
}

export const TextArea = ({
  labelName,
  placeholder = '',
  value,
  onChange,
  onKeyDown = () => {},
  error = false,
  errorMessage = '',
  required = false,
  className = '',
  name = '',
  labelClassName = '',
  height = '120px',
  ...props
}: TextAreaProps) => {
  return (
    <div>
      <InputLabel htmlFor={labelName} className="mb-2 self-start">
        <Typography className={cn('text-base font-semibold text-text-primary', labelClassName)}>
          {labelName}
          {required && <span className="text-error-main"> *</span>}
        </Typography>
      </InputLabel>
      <textarea
        id={labelName}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        style={{ ...props, height }}
        className={cn(
          `resize-none w-full rounded-lg text-base border-0 ring-1 ring-inset ring-gray-300 p-3 focus:ring-2 focus:ring-inset ${
            error ? 'focus:ring-error-main' : 'focus:ring-primary-main'
          } focus:border-transparent placeholder:text-text-secondary text-text-primary shadow-sm`,
          className
        )}
      ></textarea>
      {error && (
        <Typography variant="body2" color="error" className="mt-1">
          {errorMessage}
        </Typography>
      )}
    </div>
  );
};
