import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isValidUUID(value: unknown): value is string {
  return typeof value === 'string' && UUID_REGEX.test(value.trim())
}

// Parse a free-form description block into key/value pairs.
// Supports multiline values: lines that don't start with a "Key:" are
// appended to the previous key's value with a newline.
export function parseDescription(description?: string | null): Record<string, string> {
  if (!description) return {}

  const lines = description.replace(/\r\n/g, '\n').split('\n')
  const result: Record<string, string> = {}
  let currentKey: string | null = null

  const keyRegex = /^\s*([A-Za-z0-9 _\-]+):\s*(.*)$/

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    const keyMatch = line.match(keyRegex)

    if (keyMatch) {
      currentKey = keyMatch[1].trim().toLowerCase()
      const value = keyMatch[2] ?? ''
      result[currentKey] = value
    } else if (currentKey) {
      // continuation line for the last key
      result[currentKey] = (result[currentKey] ? result[currentKey] + '\n' : '') + line
    }
  }

  return result
}
