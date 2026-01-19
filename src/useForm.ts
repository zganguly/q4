import { useState } from 'react';
import type { FormModel, FormErrors } from './types';

type UseFormReturn<T> = {
  values: T;
  errors: FormErrors<T>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  handleChange: <K extends keyof T>(name: K, value: T[K]) => void;
  handleBlur: <K extends keyof T>(name: K, validate: (value: T[K]) => string) => void;
  handleSubmit: (onSubmit: (values: T) => void) => (e: React.FormEvent) => void;
  setTouched: <K extends keyof T>(name: K, touched: boolean) => void;
};

function useForm<T extends Record<string, any>>(
  initialValues: T,
  validate: (values: T) => FormErrors<T>
): UseFormReturn<T> {
  const [form, setForm] = useState<FormModel<T>>({
    values: initialValues,
    errors: {},
    touched: {},
    isValid: false,
  });

  const handleChange = <K extends keyof T>(name: K, value: T[K]) => {
    const newValues = { ...form.values, [name]: value };
    const newErrors = validate(newValues);
    const hasErrors = Object.values(newErrors).some(err => err !== '');
    
    setForm({
      values: newValues,
      errors: newErrors,
      touched: { ...form.touched, [name]: true },
      isValid: !hasErrors,
    });
  };

  const handleBlur = <K extends keyof T>(name: K, validateField: (value: T[K]) => string) => {
    const value = form.values[name];
    const error = validateField(value);
    
    setForm({
      ...form,
      errors: { ...form.errors, [name]: error },
      touched: { ...form.touched, [name]: true },
    });
  };

  const handleSubmit = (onSubmit: (values: T) => void) => {
    return (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validate(form.values);
      const hasErrors = Object.values(errors).some(err => err !== '');
      
      if (!hasErrors) {
        onSubmit(form.values);
      } else {
        setForm({
          ...form,
          errors,
          touched: Object.keys(form.values).reduce((acc, key) => {
            acc[key as keyof T] = true;
            return acc;
          }, {} as Partial<Record<keyof T, boolean>>),
        });
      }
    };
  };

  const setTouched = <K extends keyof T>(name: K, touched: boolean) => {
    setForm({
      ...form,
      touched: { ...form.touched, [name]: touched },
    });
  };

  return {
    values: form.values,
    errors: form.errors,
    touched: form.touched,
    isValid: form.isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    setTouched,
  };
}

export default useForm;
