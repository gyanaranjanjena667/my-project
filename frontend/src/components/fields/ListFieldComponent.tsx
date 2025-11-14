/**
 * Optimized List (Select) Field Component with Enhanced Styling
 */

'use client';

import React, { memo } from 'react';
import { Controller, Control } from 'react-hook-form';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { ArrowDropDown } from '@mui/icons-material';
import { FieldConfig } from '../../types/form.types';
import { getValidationRules, normalizeFieldName, getDefaultValue } from '../../utils/validation';

interface ListFieldComponentProps {
  field: FieldConfig;
  control: Control<any>;
}

const ListFieldComponent = memo<ListFieldComponentProps>(({ field, control }) => {
  const fieldName = normalizeFieldName(field.name);
  const validationRules = getValidationRules(field);
  const defaultValue = getDefaultValue(field);

  return (
    <Controller
      name={fieldName}
      control={control}
      defaultValue={defaultValue}
      rules={validationRules}
      render={({ field: formField, fieldState: { error } }) => (
        <FormControl
          fullWidth
          margin="normal"
          required={field.required}
          error={!!error}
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
        >
          <InputLabel id={`${fieldName}-label`}>{field.name}</InputLabel>
          <Select
            {...formField}
            labelId={`${fieldName}-label`}
            label={field.name}
            inputProps={{ 'aria-label': field.name }}
            IconComponent={ArrowDropDown}
            sx={{
              '& .MuiSelect-icon': {
                color: 'primary.main',
              },
            }}
          >
            {field.listOfValues1?.map((option, index) => (
              <MenuItem
                key={`${field.id}-${index}-${option}`}
                value={option}
                sx={{
                  '&:hover': {
                    backgroundColor: 'primary.light',
                    color: 'white',
                  },
                  '&.Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  },
                }}
              >
                {option}
              </MenuItem>
            ))}
          </Select>
          {error && <FormHelperText>{error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
});

ListFieldComponent.displayName = 'ListFieldComponent';

export default ListFieldComponent;
