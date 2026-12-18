/** Joins truthy CSS class names cleanly without external helper dependencies. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
