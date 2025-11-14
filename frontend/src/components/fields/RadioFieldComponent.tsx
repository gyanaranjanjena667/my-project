/**
 * Optimized Radio Field Component with Enhanced Styling
 */

'use client';

import React, { memo } from 'react';
import { Controller, Control } from 'react-hook-form';
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
  Box,
} from '@mui/material';
import { FieldConfig } from '../../types/form.types';
import { getValidationRules, normalizeFieldName, getDefaultValue } from '../../utils/validation';

interface RadioFieldComponentProps {
  field: FieldConfig;
  control: Control<any>;
}

const RadioFieldComponent = memo<RadioFieldComponentProps>(({ field, control }) => {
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
          component="fieldset"
          margin="normal"
          required={field.required}
          error={!!error}
          fullWidth
        >
          <FormLabel
            component="legend"
            sx={{
              mb: 2,
              fontWeight: 600,
              color: 'text.primary',
              '&.Mui-focused': {
                color: 'primary.main',
              },
            }}
          >
            {field.name}
          </FormLabel>
          <RadioGroup
            {...formField}
            row
            aria-label={field.name}
            sx={{
              '& .MuiFormControlLabel-root': {
                marginRight: 3,
              },
            }}
          >
            {field.listOfValues1?.map((option, index) => (
              <FormControlLabel
                key={`${field.id}-${index}-${option}`}
                value={option}
                control={
                  <Radio
                    sx={{
                      color: 'primary.main',
                      '&.Mui-checked': {
                        color: 'primary.main',
                      },
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        opacity: 0.1,
                      },
                    }}
                  />
                }
                label={
                  <Box
                    component="span"
                    sx={{
                      fontWeight: formField.value === option ? 600 : 400,
                      color: formField.value === option ? 'primary.main' : 'text.primary',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {option}
                  </Box>
                }
                sx={{
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    borderRadius: 2,
                  },
                }}
              />
            ))}
          </RadioGroup>
          {error && (
            <FormHelperText sx={{ mt: 1, ml: 0 }}>
              {error.message}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
});

RadioFieldComponent.displayName = 'RadioFieldComponent';

export default RadioFieldComponent;
