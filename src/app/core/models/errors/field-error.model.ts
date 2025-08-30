// src/app/models/errors/field-error.model.ts

export type FieldErrors = Record<string, string>;

export interface FieldError {
  field: string;
  message: string;
  code?: string | number;
}
