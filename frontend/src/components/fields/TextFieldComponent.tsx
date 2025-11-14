/**
 * Optimized Text Field Component with Enhanced Styling
 */

'use client';

import React, { memo } from 'react';
import { Controller, Control } from 'react-hook-form';
import { TextField, InputAdornment } from '@mui/material';
import { Person, Email } from '@mui/icons-material';
import { FieldConfig } from '../../types/form.types';
import { getValidationRules, normalizeFieldName, getDefaultValue } from '../../utils/validation';

interface TextFieldComponentProps {
  field: FieldConfig;
  control: Control<any>;
}

const TextFieldComponent = memo<TextFieldComponentProps>(({ field, control }) => {
  const fieldName = normalizeFieldName(field.name);
  const validationRules = getValidationRules(field);
  const defaultValue = getDefaultValue(field);
  const isEmail = field.name.toLowerCase() === 'email';
  const isName = field.name.toLowerCase().includes('name');

  // Get appropriate icon
  const getIcon = () => {
    if (isEmail) return <Email sx={{ color: 'text.secondary' }} />;
    if (isName) return <Person sx={{ color: 'text.secondary' }} />;
    return null;
  };

  return (
    <Controller
      name={fieldName}
      control={control}
      defaultValue={defaultValue}
      rules={validationRules}
      render={({ field: formField, fieldState: { error } }) => {
        // Handle email field - convert to lowercase as user types
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          if (isEmail) {
            // Convert to lowercase in real-time for email fields
            const value = e.target.value.toLowerCase();
            formField.onChange(value);
          } else {
            formField.onChange(e);
          }
        };

        // Trim email on blur
        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
          if (isEmail) {
            const trimmed = e.target.value.trim();
            formField.onChange(trimmed);
          }
          formField.onBlur();
        };

        return (
          <TextField
            {...formField}
            onChange={handleChange}
            onBlur={handleBlur}
            label={field.name}
            fullWidth
            margin="normal"
            required={field.required}
            error={!!error}
            helperText={error?.message || (isEmail ? 'Enter a valid email address' : '')}
            type={isEmail ? 'email' : 'text'}
            inputProps={{
              minLength: field.minLength,
              maxLength: field.maxLength,
              autoComplete: isEmail ? 'email' : 'off',
              spellCheck: false,
            }}
            InputProps={{
              startAdornment: getIcon() ? (
                <InputAdornment position="start">{getIcon()}</InputAdornment>
              ) : null,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
                '&.Mui-focused fieldset': {
                  borderWidth: 2,
                },
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: 'primary.main',
              },
            }}
          />
        );
      }}
    />
  );
});

TextFieldComponent.displayName = 'TextFieldComponent';

export default TextFieldComponent;
