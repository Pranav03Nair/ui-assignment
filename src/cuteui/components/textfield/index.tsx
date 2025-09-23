import { Typography, InputLabel } from '@mui/material';
import React from 'react';

import { cn } from '@/cuteui/lib/cn';

interface CustomTextFieldProps {
  id?: string;
  labelName: string;
  placeholder?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  error?: boolean;
  errorMessage?: string;
  required?: boolean;
  width?: string;
  height?: string;
  className?: string;
  labelClassName?: string;
  type?: string;
  disabled?: boolean;
  name?: string;
}

export const TextField: React.FC<CustomTextFieldProps> = ({
  id,
  labelName,
  placeholder = '',
  value,
  onChange,
  onKeyDown = () => {},
  error = false,
  errorMessage = '',
  required = false,
  className = '',
  labelClassName = '',
  type = 'text',
  disabled = false,
  name,
  ...props
}) => {
  return (
    <div className="w-full">
      <InputLabel htmlFor={id} className="mb-2 self-start">
        <Typography className={cn('text-base font-semibold text-text-primary', labelClassName)}>
          {labelName}
          {required && <span className="text-error-main"> *</span>}
        </Typography>
      </InputLabel>
      <input
        id={id}
        placeholder={placeholder}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        style={{ ...props }}
        disabled={disabled}
        className={cn(
          `border-0 text-base rounded-lg bg-background-default p-3 w-full text-text-primary ring-1 ring-inset ring-gray-300 placeholder:text-text-secondary focus:ring-2 focus:ring-inset ${
            error ? 'focus:ring-error-main' : 'focus:ring-primary-main'
          } ${disabled ? 'opacity-50 cursor-not-allowed bg-background-disabled' : ''} shadow-sm`,
          className
        )}
      />
      {error && errorMessage && (
        <Typography variant="body2" color="error" className="mt-1">
          {errorMessage}
        </Typography>
      )}
    </div>
  );
};
