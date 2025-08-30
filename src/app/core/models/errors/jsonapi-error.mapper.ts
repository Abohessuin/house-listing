// src/app/models/errors/jsonapi-error.mapper.ts

import { JsonApiErrorItemDto } from './jsonapi-error.dto';
import { FieldErrors } from './field-error.model';

export function mapJsonApiErrors(
  errors: JsonApiErrorItemDto[] | null | undefined
): FieldErrors {
  const result: FieldErrors = {};
  if (!Array.isArray(errors)) return result;

  for (const err of errors) {
    const pointer = err?.source?.pointer ?? '';
    const field = attributeFromPointer(pointer);
    const message = err?.detail || err?.title || 'Invalid';

    if (!field) continue;

    result[field] = result[field] ? `${result[field]}; ${message}` : message;
  }

  return result;
}

export function attributeFromPointer(pointer: string): string | null {
  // expected format: "/data/attributes/<field>"
  if (!pointer) return null;
  const parts = pointer.split('/').filter(Boolean);
  const idx = parts.indexOf('attributes');
  return idx >= 0 && parts[idx + 1] ? parts[idx + 1] : null;
}
