/** Joins class names and ignores false, null, undefined, 0 and empty strings. */
export function cn(...classes: unknown[]): string {
  return classes.filter((value): value is string => typeof value === 'string' && value.length > 0).join(' ');
}
