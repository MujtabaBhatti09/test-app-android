import { ValidationRule } from '../types';

export const validators = {
  required: ((value: any): string | null => {
    if (!value || value.toString().trim() === '') {
      return 'This field is required';
    }
    return null;
  }) as ValidationRule,

  number: ((value: any): string | null => {
    if (isNaN(value) || value < 0) {
      return 'Must be a valid number';
    }
    return null;
  }) as ValidationRule,

  minValue: (min: number): ValidationRule => (value: any): string | null => {
    if (parseFloat(value) < min) {
      return `Must be at least ${min}`;
    }
    return null;
  },

  maxLength: (max: number): ValidationRule => (value: any): string | null => {
    if (value && value.length > max) {
      return `Must be less than ${max} characters`;
    }
    return null;
  }
};