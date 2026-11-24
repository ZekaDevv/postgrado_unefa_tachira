/**
 * Composes conditional class names cleanly without external dependencies.
 * Accepts strings, falsy values, and nested arrays.
 */
export function cn(...inputs) {
  const classes = []

  for (const input of inputs) {
    if (!input) continue
    if (typeof input === 'string') {
      const trimmed = input.trim()
      if (trimmed) classes.push(trimmed)
    } else if (Array.isArray(input)) {
      const nested = cn(...input)
      if (nested) classes.push(nested)
    }
  }

  return classes.join(' ')
}
