/**
 * Extract initials from a full name
 * @param name - Full name (e.g., "Rachel Donovan")
 * @returns Initials in uppercase (e.g., "RD")
 *
 * @example
 * getInitials("Rachel Donovan") // returns "RD"
 * getInitials("John") // returns "J"
 * getInitials("Mary Jane Watson") // returns "MJW"
 */
export function getInitials(name: string): string {
  if (!name || name.trim().length === 0) {
    return ''
  }

  return name
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase())
    .join('')
}
