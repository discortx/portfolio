/**
 * Tiny classnames joiner — filters falsy values and joins with a space.
 * Avoids pulling in clsx/tailwind-merge for a project this size.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
