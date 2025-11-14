/**
 * Optimized Dynamic Field Component
 * Renders appropriate field component based on fieldType
 */

'use client';

import React, { memo } from 'react';
import { Control } from 'react-hook-form';
import { FieldConfig } from '../types/form.types';
import TextFieldComponent from './fields/TextFieldComponent';
import ListFieldComponent from './fields/ListFieldComponent';
import RadioFieldComponent from './fields/RadioFieldComponent';

interface DynamicFieldProps {
  field: FieldConfig;
  control: Control<any>;
}

const DynamicField = memo<DynamicFieldProps>(({ field, control }) => {
  switch (field.fieldType) {
    case 'TEXT':
      return <TextFieldComponent field={field} control={control} />;
    case 'LIST':
      return <ListFieldComponent field={field} control={control} />;
    case 'RADIO':
      return <RadioFieldComponent field={field} control={control} />;
    default:
      console.warn(`Unknown field type: ${field.fieldType}`);
      return null;
  }
});

DynamicField.displayName = 'DynamicField';

export default DynamicField;
