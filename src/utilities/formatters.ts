/**
 * Format a numeric amount to localized USD currency ($xx.xx)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format seat human-readable identifier (e.g. "Orchestra • Row C, Seat 14")
 */
export function formatSeatLabel(sectionName: string, row: string, number: number): string {
  return `${sectionName} — Row ${row}, Seat ${number}`
}

/**
 * Format short seat code (e.g. "C-14")
 */
export function formatSeatCode(row: string, number: number): string {
  return `${row}${number}`
}

/**
 * Format seconds to MM:SS string
 */
export function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

/**
 * Generate a randomized reference code (e.g., "LUM-9482-TX")
 */
export function generateReferenceCode(): string {
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase()
  const digits = Math.floor(1000 + Math.random() * 9000)
  return `LUM-${digits}-${randomPart}`
}
