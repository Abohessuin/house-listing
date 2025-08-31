import { HttpErrorResponse } from '@angular/common/http';
import { FieldError } from './field-error.model';

export interface JsonApiErrorItemDto {
  title?: string;
  detail?: string;
  code?: string | number;
  status?: string | number;
  source?: { pointer?: string };
}

export function mapJsonApiErrors(source: unknown): FieldError[] {
  const items = extractJsonApiErrorItems(source);
  if (!Array.isArray(items) || items.length === 0) return [];

  return items.map((e) => ({
    field: pointerToField(e?.source?.pointer) ?? 'general',
    message: e?.detail || e?.title || 'Unknown error',
  }));
}

function pointerToField(pointer?: string): string | null {
  if (!pointer || typeof pointer !== 'string') return null;
  const segs = pointer.split('/').filter(Boolean);
  return segs.length ? segs[segs.length - 1] : null;
}

function extractJsonApiErrorItems(
  input: unknown
): JsonApiErrorItemDto[] | null {
  if (isHttpErrorResponse(input)) {
    const data = input.error;
    if (data && Array.isArray((data as any).errors)) {
      return (data as any).errors as JsonApiErrorItemDto[];
    }
    if (Array.isArray(data)) {
      return data as JsonApiErrorItemDto[];
    }
    return null;
  }

  if (
    input &&
    typeof input === 'object' &&
    Array.isArray((input as any).errors)
  ) {
    return (input as any).errors as JsonApiErrorItemDto[];
  }

  if (Array.isArray(input)) {
    return input as JsonApiErrorItemDto[];
  }

  return null;
}

function isHttpErrorResponse(x: unknown): x is HttpErrorResponse {
  return (
    !!x &&
    typeof x === 'object' &&
    'status' in (x as any) &&
    'error' in (x as any)
  );
}
