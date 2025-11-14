/**
 * Validation utilities for form fields
 */

import { FieldConfig } from '../types/form.types';

// Comprehensive email validation pattern
const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

/**
 * Generate validation rules for a field
 */
export const getValidationRules = (field: FieldConfig) => {
  const rules: Record<string, any> = {};

  if (field.required) {
    rules.required = `${field.name} is required`;
  }

  if (field.fieldType === 'TEXT') {
    if (field.minLength) {
      rules.minLength = {
        value: field.minLength,
        message: `Minimum length is ${field.minLength}`,
      };
    }

    if (field.maxLength) {
      rules.maxLength = {
        value: field.maxLength,
        message: `Maximum length is ${field.maxLength}`,
      };
    }

    // Email validation
    if (field.name.toLowerCase() === 'email') {
      rules.pattern = {
        value: EMAIL_PATTERN,
        message: 'Please enter a valid email address (e.g., example@mail.com)',
      };
      // Additional email validation
      rules.validate = (value: string) => {
        if (!value) return true; // Let required handle empty
        const email = value.toLowerCase().trim();
        
        // Check for @ symbol
        if (!email.includes('@')) {
          return 'Email must contain @ symbol (e.g., user@example.com)';
        }
        
        const parts = email.split('@');
        if (parts.length !== 2) {
          return 'Email must have exactly one @ symbol';
        }
        
        const [local, domain] = parts;
        
        // Validate local part (before @)
        if (!local || local.length === 0) {
          return 'Email must have text before @ (e.g., user@example.com)';
        }
        if (local.length > 64) {
          return 'Email part before @ is too long (max 64 characters)';
        }
        if (!/^[a-z0-9._%+-]+$/i.test(local)) {
          return 'Email can only contain letters, numbers, and . _ % + - before @';
        }
        
        // Validate domain part (after @)
        if (!domain || domain.length === 0) {
          return 'Email must have domain after @ (e.g., example.com)';
        }
        if (!domain.includes('.')) {
          return 'Email domain must contain a dot (e.g., example.com)';
        }
        
        const domainParts = domain.split('.');
        if (domainParts.length < 2) {
          return 'Email must have valid domain (e.g., example.com)';
        }
        
        const extension = domainParts[domainParts.length - 1];
        if (extension.length < 2) {
          return 'Email domain extension must be at least 2 characters (e.g., .com, .org)';
        }
        if (extension.length > 10) {
          return 'Email domain extension is too long';
        }
        
        // Final pattern check
        if (!EMAIL_PATTERN.test(email)) {
          return 'Please enter a valid email address (e.g., example@mail.com)';
        }
        
        return true; // Valid email
      };
    }
  }

  return rules;
};

/**
 * Normalize field name to form field name
 */
export const normalizeFieldName = (name: string): string => {
  return name.toLowerCase().replace(/\s+/g, '');
};

/**
 * Get default value for a field
 */
export const getDefaultValue = (field: FieldConfig): string => {
  if (field.defaultValue) {
    return field.defaultValue;
  }

  if (field.fieldType === 'LIST' || field.fieldType === 'RADIO') {
    return field.listOfValues1?.[0] || '';
  }

  return '';
};

