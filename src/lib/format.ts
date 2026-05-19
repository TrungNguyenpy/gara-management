/**
 * src/lib/format.ts
 * Shared formatting utilities for the dashboard.
 * All functions are null/undefined/NaN-safe.
 */

/**
 * Safely coerce any value to a finite number.
 * Returns 0 for null, undefined, NaN, Infinity, or non-numeric strings.
 */
export function safeNumber(value: unknown): number {
  const n = Number(value ?? 0)
  return isFinite(n) ? n : 0
}

/**
 * Format a value as Vietnamese currency (₫).
 * Handles null, undefined, NaN, string-encoded numbers gracefully.
 * Always returns a valid, non-crashing string.
 *
 * @example
 * formatCurrency(1500000)   // "1.500.000 ₫"
 * formatCurrency(null)      // "0 ₫"
 * formatCurrency(undefined) // "0 ₫"
 * formatCurrency(NaN)       // "0 ₫"
 * formatCurrency("25000")   // "25.000 ₫"
 */
export function formatCurrency(value?: number | string | null): string {
  const n = safeNumber(value)
  return n.toLocaleString("vi-VN") + " ₫"
}

/**
 * Format a date ISO string to a Vietnamese-locale date string.
 * Falls back to the current date if the input is invalid.
 */
export function formatDate(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date()
  const valid = !isNaN(d.getTime()) ? d : new Date()
  return valid.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

/**
 * Format a date ISO string to a short time string (HH:mm).
 */
export function formatTime(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date()
  const valid = !isNaN(d.getTime()) ? d : new Date()
  return valid.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
}

/**
 * Returns "—" for zero/null/undefined values, otherwise formats as currency.
 * Useful for table cells where 0 should appear as an em-dash.
 */
export function formatCurrencyOrDash(value?: number | string | null): string {
  const n = safeNumber(value)
  return n === 0 ? "—" : formatCurrency(n)
}