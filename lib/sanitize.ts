import { MAX_FIELD_LENGTH } from "./constants";

/** Remove tags, angle brackets, and control characters. Does not trim or shorten. */
export function stripUnsafe(value: string): string {
  return value.replace(/<[^>]*>/g, "").replace(/[<>]/g, "").replace(/[\u0000-\u001F\u007F]/g, "");
}

export function stripTags(value: string): string {
  return value.replace(/<[^>]*>/g, "").replace(/[<>]/g, "");
}

export function sanitizeField(value: string): string {
  return stripUnsafe(value).slice(0, MAX_FIELD_LENGTH);
}
