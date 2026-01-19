type FormErrors<T> = {
  [K in keyof T]?: string;
};

type FormModel<T> = {
  values: T;
  errors: FormErrors<T>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
};

export type { FormErrors, FormModel };
