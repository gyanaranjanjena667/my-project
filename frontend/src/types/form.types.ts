/**
 * Type definitions for dynamic form configuration
 */

export type FieldType = 'TEXT' | 'LIST' | 'RADIO';

export interface FieldConfig {
  id: number;
  name: string;
  fieldType: FieldType;
  minLength?: number;
  maxLength?: number;
  defaultValue?: string;
  required?: boolean;
  listOfValues1?: string[];
}

export interface FormData {
  data: FieldConfig[];
}

export interface FormValues {
  [key: string]: string;
}

