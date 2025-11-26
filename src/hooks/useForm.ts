import { useState } from 'react';
import { ValidationRule, FormErrors, FormTouched } from '../types';

interface UseFormReturn<T> {
  values: T;
  errors: FormErrors;
  touched: FormTouched;
  handleChange: (name: keyof T, value: any) => void;
  handleBlur: (name: keyof T) => void;
  validateAll: () => boolean;
  reset: () => void;
  setValues: (values: T) => void;
}

export const useForm = <T extends Record<string, any>>(
  initialValues: T,
  validationRules: Partial<Record<keyof T, ValidationRule[]>> = {}
): UseFormReturn<T> => {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({});

  const handleChange = (name: keyof T, value: any): void => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (errors[name as string]) {
      setErrors(prev => ({ ...prev, [name as string]: null }));
    }
  };

  const handleBlur = (name: keyof T): void => {
    setTouched(prev => ({ ...prev, [name as string]: true }));
    validateField(name, values[name]);
  };

  const validateField = (name: keyof T, value: any): boolean => {
    const rules = validationRules[name];
    if (!rules) return true;

    for (const rule of rules) {
      const error = rule(value);
      if (error) {
        setErrors(prev => ({ ...prev, [name as string]: error }));
        return false;
      }
    }
    
    setErrors(prev => ({ ...prev, [name as string]: null }));
    return true;
  };

  const validateAll = (): boolean => {
    let isValid = true;
    const newErrors: FormErrors = {};

    Object.keys(validationRules).forEach(key => {
      const name = key as keyof T;
      const rules = validationRules[name];
      if (rules) {
        for (const rule of rules) {
          const error = rule(values[name]);
          if (error) {
            newErrors[name as string] = error;
            isValid = false;
            break;
          }
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const reset = (): void => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setValues
  };
};